import axios from "axios";

export async function onSignUpService({ payload, endpoint }: callAPI) {
  return await CallAPI({ endpoint: endpoint, payload: payload });
}
export async function onLoginService({ payload, endpoint }: callAPI) {
  return await CallAPI({ endpoint: endpoint, payload: payload });
}

export type callAPI = {
  payload: Record<any, any>;
  endpoint: string;
  // params:
};
export const CallAPI = async ({ payload, endpoint }: callAPI) => {
  try {
    const result = await axios.post(endpoint, payload, {
      headers: {
        Authorization: localStorage.getItem("token") ?? "",
      },
    });
    
    return result.data;
  } catch (e: any) {
    localStorage.clear();    
    return {
      message: "Somthing wegnt wrong",
    };
  }
};
