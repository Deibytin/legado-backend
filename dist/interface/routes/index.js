"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const dashboard_routes_1 = __importDefault(require("./dashboard.routes"));
const player_routes_1 = __importDefault(require("./player.routes"));
const team_routes_1 = __importDefault(require("./team.routes"));
const router = (0, express_1.Router)();
router.use("/auth", auth_routes_1.default);
router.use("/dashboard", dashboard_routes_1.default);
router.use("/teams", team_routes_1.default);
router.use("/players", player_routes_1.default);
exports.default = router;
