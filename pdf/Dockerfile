FROM python:3.13-slim

RUN apt-get update \
	&& apt-get install -y --no-install-recommends \
		libpango-1.0-0 \
		libpangoft2-1.0-0 \
		libharfbuzz0b \
		libharfbuzz-subset0 \
		libgdk-pixbuf-2.0-0 \
		fonts-dejavu-core \
		poppler-utils \
	&& rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

WORKDIR /work
ENTRYPOINT ["weasyprint"]
