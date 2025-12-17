import { Kafka } from "kafkajs";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASS,
    },
});
export const sendMailConsumer = async () => {
    try {
        const kafka = new Kafka({
            clientId: "mail-service",
            brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
        });
        const consumer = kafka.consumer({
            groupId: "mail-service-group",
            sessionTimeout: 30000,
            heartbeatInterval: 3000,
        });
        await consumer.connect();
        await consumer.subscribe({
            topic: "send-mail",
            fromBeginning: false,
        });
        console.log("✅ Mail service consumer started");
        await consumer.run({
            autoCommit: true,
            eachMessage: async ({ message }) => {
                try {
                    if (!message.value)
                        return;
                    const { to, subject, html } = JSON.parse(message.value.toString());
                    await transporter.sendMail({
                        from: `<${process.env.GOOGLE_APP_EMAIL}>`,
                        to,
                        subject,
                        html,
                    });
                    console.log(`📩 Mail successfully sent to ${to}`);
                }
                catch (error) {
                    console.error("❌ Failed to send mail", error);
                }
            },
        });
    }
    catch (error) {
        console.error("❌ Failed to start Kafka", error);
    }
};
//# sourceMappingURL=consumer.js.map