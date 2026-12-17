---
role: Computer Vision Engineer
org: BIA Jobsite Safety Intelligence
when: Oct – Dec 2026
location: San Diego, CA
order: 1
logo: datanet.png
bullets:
  - "Built an end-to-end video safety pipeline in Python with FastAPI and Docker: each frame goes through an RT-DETR people detector, then tracking."
  - "Wrote the safety rules on top of tracking: restricted-zone entry, time in zone, vehicle proximity, and near misses."
  - "Replaced YOLOv8 with RT-DETR, raising zone-entry precision from 69% to 80% and recall from 85% to 92%."
  - "Benchmarked both models on 10 hand-labeled public clips (2,986 frames) with frozen thresholds for a like-for-like comparison."
  - "Shipped a one-command demo on the client's server that sends each camera event to a manager's review queue."
  - "Wrote ADR-003 and ADR-006 (architecture decision records) requiring human review before any detection becomes an official record."
---
