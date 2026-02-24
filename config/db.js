import mongoose from "mongoose";

let connect = async () => {
    try {
        mongoose
            .connect(process.env.DB_URL.replace("<password>", process.env.DB_PASSWORD),
            ).then(() => console.log("MongoDB ga ulandi"))
            .catch(err => console.error("MongoDB ga ulanishda xatolik:", err));
    } catch (error) {
        console.log(error);
    }
};

export default connect;