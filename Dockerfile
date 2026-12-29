FROM python:3.12-slim

RUN pip install --no-cache-dir blasttrace==1.4.1

ENTRYPOINT ["blasttrace"]
