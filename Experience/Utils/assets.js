import { publicPath } from "./publicPath.js";

export default [
    {
        name: "room",
        type: "glbModel",
        path: publicPath("models/Portfolio.glb")
    },
    {
        name: "screen",
        type: "videoTexture",
        path: publicPath("textures/kda.mp4"),
    }
];
