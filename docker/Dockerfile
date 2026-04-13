FROM node:22-alpine

WORKDIR /app

# 依存関係ファイルを先にコピーしてキャッシュを活用する
COPY package*.json ./
RUN npm install

EXPOSE 3000

CMD ["npm", "run", "dev"]
