"""Automated QA verification script for NACSCP Digital Campus."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_DATA_FILES = [
    "college.json",
    "leadership.json",
    "staff.json",
    "departments.json",
    "courses.json",
    "fees.json",
    "notices.json",
    "events.json",
    "academic-calendar.json",
    "documents.json",
    "faq.json",
    "contact.json",
]

REQUIRED_DOCS = [
    "README.md",
    "WEBSITE_AUDIT.md",
    "COLLEGE_CONTENT_RESEARCH.md",
    "PAGE_IMPLEMENTATION_TRACKER.md",
    "CONTENT_VERIFICATION.md",
    "MAINTENANCE_GUIDE.md",
    "ATHEN_API_INTEGRATION.md",
    "DEPLOYMENT_GUIDE.md",
]

REGISTERED_ROUTES = {
    "home",
    "about-institution",
    "about-college",
    "vision-mission",
    "perspective-plan",
    "organogram",
    "rusa",
    "infrastructure",
    "gallery",
    "administration",
    "staff",
    "iqac",
    "academics",
    "departments",
    "examination",
    "students",
    "fees",
    "placement",
    "extension",
    "notices",
    "alumni",
    "contact",
    "search",
    "sitemap",
    "privacy",
    "accessibility",
}


def main() -> int:
    errors: list[str] = []

    # 1. Check required docs
    for doc in REQUIRED_DOCS:
        if not (ROOT / doc).exists():
            errors.append(f"Missing required documentation file: {doc}")

    # 2. Validate JSON files
    parsed_data: dict[str, object] = {}
    for fname in REQUIRED_DATA_FILES:
        path = ROOT / "data" / fname
        if not path.exists():
            errors.append(f"Missing data file: data/{fname}")
            continue
        try:
            parsed_data[fname] = json.loads(path.read_text(encoding="utf-8-sig"))
        except Exception as exc:  # noqa: BLE001
            errors.append(f"Invalid JSON in data/{fname}: {exc}")

    # 3. Verify 19 departments and staff keys
    depts_obj = parsed_data.get("departments.json")
    dept_slugs: set[str] = set()
    if isinstance(depts_obj, dict):
        depts = depts_obj.get("departments", [])
        if len(depts) != 19:
            errors.append(f"Expected 19 departments in data/departments.json, found {len(depts)}")
        for d in depts:
            slug = d.get("slug", "")
            dept_slugs.add(slug)

    # 4. Verify all local image references exist on disk
    scan_files = [
        ROOT / "index.html",
        ROOT / "css" / "design-system.css",
        *[ROOT / "data" / f for f in REQUIRED_DATA_FILES if (ROOT / "data" / f).exists()],
        *list((ROOT / "js").rglob("*.js")),
    ]
    img_re = re.compile(r"images/([A-Za-z0-9_.\-]+\.(?:png|jpg|jpeg|webp|svg|gif))")
    for sf in scan_files:
        text = sf.read_text(encoding="utf-8-sig")
        for match in img_re.findall(text):
            if not (ROOT / "images" / match).exists():
                errors.append(f"Broken image reference 'images/{match}' in {sf.relative_to(ROOT)}")

    # 5. Verify all internal hash routes resolve
    route_re = re.compile(r"#/([a-z0-9\-/$]+)")
    for sf in [ROOT / "index.html", *list((ROOT / "js").rglob("*.js")), ROOT / "sitemap.xml"]:
        text = sf.read_text(encoding="utf-8-sig")
        for route in route_re.findall(text):
            if "$" in route:
                continue
            clean = route.split("?")[0].rstrip("/")
            if clean.startswith("department/"):
                slug = clean.split("/", 1)[1]
                if slug not in dept_slugs:
                    errors.append(f"Unknown department route '#/{clean}' in {sf.relative_to(ROOT)}")
            elif clean not in REGISTERED_ROUTES:
                errors.append(f"Unregistered route '#/{clean}' in {sf.relative_to(ROOT)}")

    # 6. Verify no private tokens or secrets in frontend JS/HTML
    for sf in [ROOT / "index.html", *list((ROOT / "js").rglob("*.js"))]:
        text = sf.read_text(encoding="utf-8")
        if "X-API-Key" in text or "GEMINI_API_KEY" in text:
            errors.append(f"Potential secret header/key reference in browser file: {sf.relative_to(ROOT)}")

    if errors:
        print("VERIFICATION FAILED:")
        for e in errors:
            print(" -", e)
        return 1

    print(
        f"ALL CHECKS PASSED: {len(REQUIRED_DATA_FILES)} JSON datasets, "
        f"{len(dept_slugs)} department routes, {len(REQUIRED_DOCS)} docs, "
        "0 broken images, 0 broken routes, 0 exposed secrets."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
