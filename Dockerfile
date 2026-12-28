FROM node:24-alpine AS base
WORKDIR /app
#_________________________________________________
FROM base AS dev
COPY package*.json .
RUN npm ci 
COPY . . 
EXPOSE 8000
CMD ["npm", "run", "dev"]


#_________________________________________________
FROM base AS build
COPY package*.json .
RUN npm ci --omit=dev
COPY . . 

#_________________________
FROM base AS runtime 
COPY --from=build /app .
ENV NODE_ENV=production
USER node
EXPOSE 8000
CMD [ "node", "src/index.js"]
