FROM cloudron/base:4.2.0

RUN mkdir -p /app/code
WORKDIR /app/code

COPY package.json package-lock.json /app/code/
RUN npm install --production

COPY . /app/code/

ENV PORT=3000
EXPOSE 3000

CMD ["/app/code/start.sh"]
