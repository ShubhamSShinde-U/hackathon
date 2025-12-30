import { CallAPI, type callAPI } from "./login.service";

export async function onGetPostService({ payload, endpoint }: callAPI) {
  return await CallAPI({ endpoint: endpoint, payload: payload });
}

export async function onCreatePostService({ payload, endpoint }: callAPI) {
  return await CallAPI({ endpoint: endpoint, payload: payload });
}