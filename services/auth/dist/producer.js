import { Kafka } from "kafkajs";
import dotenv from "dotenv";
dotenv.config();
let producer = null;
let admin = null;
export const connectKafka = async () => {
    try {
        const kafka = new Kafka({
            clientId: "auth-service",
            brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
        });
        // Admin connection
        admin = kafka.admin();
        await admin.connect();
        const topics = await admin.listTopics();
        // FIXED: Create only if topic does NOT exist
        if (!topics.includes("send-mail")) {
            await admin.createTopics({
                topics: [
                    {
                        topic: "send-mail",
                        numPartitions: 1,
                        replicationFactor: 1,
                    },
                ],
            });
            console.log("✅ Topic 'send-mail' created");
        }
        else {
            console.log("ℹ️ Topic 'send-mail' already exists");
        }
        await admin.disconnect();
        // Producer connection
        producer = kafka.producer();
        await producer.connect();
        console.log("✅ Producer connected to kafka");
    }
    catch (error) {
        console.log("❌ Failed to connect kafka", error);
    }
};
export const publishToTopic = async (topic, message) => {
    if (!producer) {
        console.log("❌ Kafka producer is not initialized");
        return;
    }
    try {
        await producer.send({
            topic,
            messages: [{ value: JSON.stringify(message) }],
            acks: -1, // ensure durability
        });
        console.log(`📨 Message sent to topic '${topic}'`);
    }
    catch (error) {
        console.log("❌ Failed to publish message to kafka.", error);
    }
};
export const disconnectKafka = async () => {
    if (producer) {
        await producer.disconnect(); // FIXED
    }
};
//# sourceMappingURL=producer.js.map