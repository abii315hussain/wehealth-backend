import admin from 'firebase-admin';
import * as serviceAccount from './balance-adminsdk.json';

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

// const options = {
//     priority: 'high',
//     timeToLive: 60 * 60 * 24,
// };

export const sendNotification = (payload: any) => {
    const data = {
        sender: payload.data.sender,
        senderName: payload.data.senderName,
        senderImage: payload.data.senderImage,
        receiver: payload.data.receiver,
        type: payload.data.notificationType,
        jobId: payload?.data?.jobId ?? '',
        notificationType: payload.data.notificationType,
        title: payload.notification.title,
        body: payload.notification.body,
        meta: payload.notification.data,
    };

    admin
        .messaging()
        .send(payload)
        .then(async (response) => {
            if (payload.data.notificationType !== 'chat') {
                // const notification = new Notification(data);
                // const notificationJob = await notification.save();

                console.log('Successfully sent message:', response);
                // console.log('Successfully saved message:', notificationJob);
            }
        })
        .catch((error) => {
            console.log('Error sending message:', error);
        });
};

export const subscribe = (registrationToken: any, topic: string) =>
    admin
        .messaging()
        .subscribeToTopic(registrationToken, topic)
        .then((response) => {
            console.log(`${topic} Subscribed to topic successfully.`);
        });
