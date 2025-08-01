import * as functions from "firebase-functions";
import express from "express";
import next from "next";

const app = next({
  dev: false,
  conf: {
    distDir: "next/.next",
  },
});

const handle = app.getRequestHandler();
const server = express();

server.all("*", async (req, res) => {
  await app.prepare();
  handle(req, res);
});

export const nextjs = functions.https.onRequest(server);
