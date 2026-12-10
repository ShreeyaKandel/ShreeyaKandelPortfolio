import { fullProfile } from "../lib/markdown";

export const GET = () => new Response(fullProfile(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
