FROM node:20-alpine

# Install cron
RUN apk add --no-cache dcron tzdata
ENV TZ=Europe/Madrid

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Cron jobs:
# Mon–Fri 8:00 → generate new post from top keyword
# Mon    9:00 → check SEO rankings
RUN echo "0 8 * * 1-5 cd /app && node content-gen/generate-post.mjs >> /var/log/content-gen.log 2>&1" > /etc/crontabs/root
RUN echo "0 9 * * 1   cd /app && node seo-tracker/tracker.mjs >> /var/log/seo-tracker.log 2>&1" >> /etc/crontabs/root

CMD ["crond", "-f", "-l", "8"]
