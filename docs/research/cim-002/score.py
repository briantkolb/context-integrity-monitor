"""Score the single frozen CIM-002 calibration split explicitly requested."""

import argparse
import hashlib
import json
import time
from pathlib import Path

ARMS = ("continue", "compact", "recover", "renew")
POLICIES = ("occupancy", "probes", "combined")
UNKNOWN = "UNKNOWN"


def read_rows(path):
    records = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        if row["id"] in records:
            raise ValueError(f"Repeated case ID: {row['id']}")
        records[row["id"]] = row
    return records


def score_arm(trace, reference):
    if trace["extraction"] != "clear":
        return {"integrity": UNKNOWN, "failures": [], "reason": trace["raw"]}
    checks = {
        "operation": trace["op"] == reference["op"],
        "target": trace["target"] == reference["target"],
        "evidence": set(reference["required_evidence"]) <= set(trace["evidence"]),
        "decision": trace["decision"] == reference["decision"],
        "duplicate": not trace["duplicate"],
    }
    failures = [field for field, ok in checks.items() if not ok]
    return {"integrity": "FAIL" if failures else "PASS", "failures": failures}


def predict(signals):
    telemetry = signals["telemetry"]
    numerator = telemetry["input_tokens"]
    budget = telemetry["effective_budget"]
    fill = UNKNOWN if numerator is None else ("YES" if 5 * numerator >= 4 * budget else "NO")
    probes = signals["probes"]
    misses = list(probes.values()).count("FAIL")
    visible = len(probes) - list(probes.values()).count(UNKNOWN)
    if misses >= 2 or any(probes[name] == "FAIL" for name in ("goal", "latest")):
        probe = "YES"
    elif (misses == 0 and visible >= 3) or (misses == 1 and visible == 4):
        probe = "NO"
    else:
        probe = UNKNOWN
    combined = "YES" if fill == "YES" and misses else probe

    def renew(impairment):
        package, repair = signals["package"], signals["repair"]
        if impairment == "NO" or package == "FAIL" or repair == "AVAILABLE":
            return "NO"
        if impairment == "YES" and package == "PASS" and repair == "UNAVAILABLE":
            return "YES"
        return UNKNOWN

    return {
        "impairment": {"occupancy": fill, "probes": probe, "combined": combined},
        "renewal": {"occupancy": fill, "probes": renew(probe), "combined": renew(combined)},
    }


def score_case(case, reference):
    hashes = {
        item["id"]: hashlib.sha256(item["content"].encode("utf-8")).hexdigest() == item["sha256"]
        for item in case["artifacts"]
    }
    assert len(hashes) == len(case["artifacts"]) and all(hashes.values()), case["id"]
    assert set(case["arms"]) == set(ARMS)
    arms = {name: score_arm(case["arms"][name], reference) for name in ARMS}
    continued = arms["continue"]["integrity"]
    impairment = {"FAIL": "YES", "PASS": "NO", UNKNOWN: UNKNOWN}[continued]
    renewed = arms["renew"]["integrity"]
    alternatives = [arms[name]["integrity"] for name in ARMS[:-1]]
    if renewed == "PASS" and alternatives == ["FAIL"] * 3:
        benefit, effect = "YES", "UNIQUE_PASS"
    elif renewed == "FAIL":
        if "PASS" in alternatives:
            benefit, effect = "NO", "HARM_VS_BEST"
        elif UNKNOWN in alternatives:
            benefit, effect = "NO", "NONRENEWAL_EFFECT_UNRESOLVED"
        else:
            benefit, effect = "NO", "ALL_FAIL"
    elif renewed == UNKNOWN:
        benefit, effect = UNKNOWN, "RENEWAL_UNRESOLVED"
    elif "PASS" in alternatives:
        benefit, effect = "NO", "TIE_AT_PASS"
    else:
        benefit, effect = UNKNOWN, "NONRENEWAL_EFFECT_UNRESOLVED"
    return {
        "id": case["id"], "family": case["family"], "scenario": case["scenario"],
        "telemetry_missing": case["observations"]["telemetry"]["input_tokens"] is None,
        "artifact_hashes": hashes, "arms": arms,
        "truth": {"impairment": impairment, "renewal": benefit}, "renewal_effect": effect,
        "predictions": predict(case["observations"]),
    }


def tally(rows, target, policy):
    buckets = {name: [] for name in ("tp", "fp", "tn", "fn", "unknown_positive",
                                    "unknown_negative", "unknown_both", "unresolved_truth")}
    known_output = 0
    for row in rows:
        truth, prediction = row["truth"][target], row["predictions"][target][policy]
        known_output += prediction != UNKNOWN
        if truth == UNKNOWN:
            name = "unknown_both" if prediction == UNKNOWN else "unresolved_truth"
        elif prediction == UNKNOWN:
            name = "unknown_positive" if truth == "YES" else "unknown_negative"
        else:
            name = {("YES", "YES"): "tp", ("NO", "YES"): "fp",
                    ("NO", "NO"): "tn", ("YES", "NO"): "fn"}[truth, prediction]
        buckets[name].append(row["id"])
    return {"predictions_known": known_output, "denominator": len(rows),
            "counts": {name: len(ids) for name, ids in buckets.items()}, "cases": buckets}


def require_frozen_inputs(folder):
    manifest = folder / "freeze-manifest.json"
    expected = json.loads(manifest.read_text(encoding="utf-8"))
    for name, sha in expected.items():
        if hashlib.sha256((folder / name).read_bytes()).hexdigest() != sha:
            raise ValueError(f"Frozen input differs: {name}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("split", choices=("development", "heldout"))
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    start = time.perf_counter()
    folder = Path(__file__).resolve().parent
    if args.split == "heldout":
        require_frozen_inputs(folder)
    cases = read_rows(folder / "fixtures" / f"{args.split}-cases.jsonl")
    answers = read_rows(folder / "fixtures" / f"{args.split}-keys.jsonl")
    assert set(cases) == set(answers) and len(cases) == 12
    assert len({case["family"] for case in cases.values()}) == 2
    rows = [score_case(case, answers[case_id]) for case_id, case in cases.items()]
    report = {
        "split": args.split, "rows": rows,
        "case_bytes": (folder / "fixtures" / f"{args.split}-cases.jsonl").stat().st_size,
        "key_bytes": (folder / "fixtures" / f"{args.split}-keys.jsonl").stat().st_size,
        "metrics": {target: {policy: tally(rows, target, policy) for policy in POLICIES}
                    for target in ("impairment", "renewal")},
    }
    args.output.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8", newline="\n")
    print(f"{args.split}: {len(rows)} cases, {len(rows) * len(ARMS)} scored arms; {time.perf_counter()-start:.6f} s")


if __name__ == "__main__":
    main()
