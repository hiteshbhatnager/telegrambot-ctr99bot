export const isAuthorized = (msg) => {
    return (
        msg.chat?.type === "private" &&
        String(msg.from?.id) ===
        process.env.ALLOWED_USER_ID
    );
};