import { readUsers, writeUsers } from "../helpers/fileDb";
import parseBody from "../helpers/parseBody";
import addRoutes from "../helpers/RouteHandler";
import sendJson from "../helpers/sendJSON";

addRoutes("GET", "/", (req, res) => {
  sendJson(res, 200, {
    message: "Hello from node js with ts>>>",
    path: req.url,
  });
});

addRoutes("GET", "/api", (req, res) => {
  sendJson(res, 200, {
    message: "Hello from node js with ts>>>",
    path: req.url,
  });
});

addRoutes("POST", "/api/users", async (req, res) => {
  const body = await parseBody(req);

  let users = readUsers();
  const newUser = {
    id: Date.now(),
    ...body,
  };

  users.push(newUser);

  writeUsers(users);
  sendJson(res, 201, { success: true, data: body });
});

addRoutes("PUT", "/api/users/:id", async (req, res) => {
  const { id } = (req as any).params;
  const body = await parseBody(req);

  const users = readUsers();

  const index = users.findIndex((user: any) => String(user.id) === String(id));

  if (index === -1) {
    sendJson(res, 404, {
      success: false,
      message: "user not found",
    });
    return;
  }

  users[index] = {
    ...users[index],
    ...body,
  };

  writeUsers(users);

  sendJson(res, 202, {
    success: true,
    message: `id ${id} user updated`,
    data: users[index],
  });
});

addRoutes("DELETE", "/api/users/:id", (req, res) => {
  const { id } = (req as any).params;
  const users = readUsers();

  const index = users.findIndex((user: any) => String(user.id) === String(id));

  if (index === -1) {
    sendJson(res, 404, {
      success: false,
      message: "user not found",
    });
    return;
  }

  const deletedUser = users.splice(index, 1)[0];
  writeUsers(users);

  sendJson(res, 200, {
    success: true,
    message: `id ${id} user deleted`,
    data: deletedUser,
  });
});
