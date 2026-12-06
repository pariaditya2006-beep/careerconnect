import Notification from '../models/Notification.js';
export default async function notify(user, message) {
 if (user) await Notification.create({ user, message });
}
