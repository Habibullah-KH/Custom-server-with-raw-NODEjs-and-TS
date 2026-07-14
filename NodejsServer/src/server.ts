import http, { IncomingMessage, Server, ServerResponse } from "http";
import config from "./config";
import addRoutes, { routes, RouteHandler } from "./helpers/RouteHandler";
import sendJson from "./helpers/sendJSON";
import "./routes";
import findDynamicRoute from "./helpers/daynamicRouteHandeler";

const server: Server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    console.log("server is running...");

    const method = req.method?.toUpperCase() || "";
    const path = req.url || "";

    const methodMap = routes.get(method);
    const handler: RouteHandler | undefined = methodMap?.get(path);

    if (handler) {
      handler(req, res);
    } 
    else if (findDynamicRoute(method, path)){
      const match = findDynamicRoute(method, path);
      (req as any).params = match?.params;
    }
    else {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          success: false,
          message: "Route not found!",
          path,
        }),
      );
    }

    // health route
    // if(req.url == "/" && req.method == "GET"){
    //     res.writeHead(200, {"content-type": "application/json"});
    //     res.end(JSON.stringify(
    //         {
    //             message: "hello from node js with typesceipt...",
    //             path: req.url,
    //         }
    //     ))
    // }
    // if(req.url == "/api" && req.method == "GET"){
    //     res.writeHead(200, {"content-type": "application/json"});
    //     res.end(JSON.stringify(
    //         {
    //             message: "Health status ok",
    //             path: req.url,
    //         }
    //     ))
    // }

    // if(req.url == "/api/users" && req.method == "POST"){
    //     const user = {
    //         id: 1,
    //         name: "alice"
    //     };
    //  res.writeHead(200, {"content-type": "application/json"});
    //     res.end(JSON.stringify(user))

    // let body = '';

    //listen for data chunk
    // req.on("data", (chunk) => {
    //     body += chunk.toString();
    // });

    // req.on("end", ()=>{
    //     try{
    //         const parseBody = JSON.parse(body);
    //     console.log(parseBody);
    //     res.end(JSON.stringify(parseBody));
    //     }
    //     catch(err: any){
    //         console.log('Error message: ', err?.message);
    //     }
    // });
    // req.on("end", ()=>{
    //     const parseBody = JSON.parse(body);
    //     console.log(parseBody);
    //     res.end(JSON.stringify(parseBody));
    // });

    // res.end(body);
    // res.end(JSON.stringify({
    //     message: "processing...",
    // })); `
    // }
  },
);

server.listen(config.port, () => {
  console.log(`server is running on port ${config.port}`);
});
