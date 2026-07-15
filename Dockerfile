
# FROM imageName:tag
# FROM node:26-alpine
FROM node:26-alpine

# Copy all from the root of the repo into the pwd of the image itself
COPY . .

# Run this command and move on to the next command or layer to configure 
RUN npm install 

# Add curl so that healthcheck can use it
RUN apk --no-cache add curl

ARG PORT=3000
ENV PORT=${PORT}

# Make sure the port that the server is expecting to use is exposed!
EXPOSE ${PORT}

# CMD should be the last thing in your Dockerfile
CMD ["npm", "start"]


