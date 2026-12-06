import { prisma } from '../../config/prisma.js';

export const getRoomMessagesFromStorage = async (roomCode) => {
  if (!roomCode) return [];
  try {
    const messages = await prisma.message.findMany({
      where: { roomCode: String(roomCode) },
      orderBy: { createdAt: 'asc' },
      take: 1000,
    });

    return messages.map((m) => ({
      id: m.id,
      content: m.content || m.text || '',
      text: m.text || m.content || '',
      message: m.text || m.content || '',
      type: m.type || (m.fileKey || m.fileUrl ? 'FILE' : 'message'),
      fileName: m.fileName,
      fileKey: m.fileKey,
      fileUrl: m.fileUrl,
      contentType: m.contentType,
      senderEmail: m.senderEmail,
      receiverEmail: m.receiverEmail,
      roomCode: m.roomCode,
      createdAt: m.createdAt ? m.createdAt.toISOString() : new Date().toISOString(),
      timestamp: m.createdAt ? m.createdAt.toISOString() : new Date().toISOString(),
    }));
  } catch (err) {
    console.error('Error fetching room messages from database:', err);
    return [];
  }
};

export const saveRoomMessageToStorage = async (roomCode, messagePayload) => {
  if (!roomCode || !messagePayload) return null;

  const content = messagePayload.content || messagePayload.text || messagePayload.message || '';
  const senderEmail = messagePayload.senderEmail || messagePayload.email || messagePayload.sender || null;
  const receiverEmail = messagePayload.receiverEmail || messagePayload.receiver || null;
  const messageType = messagePayload.type || (messagePayload.fileKey || messagePayload.fileUrl ? 'FILE' : 'message');

  try {
    const created = await prisma.message.create({
      data: {
        id: (messagePayload.id && !messagePayload.id.startsWith('temp')) ? messagePayload.id : undefined,
        roomCode: String(roomCode),
        content,
        text: messagePayload.text || content,
        type: messageType,
        fileName: messagePayload.fileName || null,
        fileKey: messagePayload.fileKey || null,
        fileUrl: messagePayload.fileUrl || null,
        contentType: messagePayload.contentType || null,
        senderEmail,
        receiverEmail,
      },
    });

    return {
      id: created.id,
      ...messagePayload,
      roomCode: String(roomCode),
      content: created.content,
      text: created.text || created.content,
      message: created.text || created.content,
      type: created.type,
      fileName: created.fileName,
      fileKey: created.fileKey,
      fileUrl: created.fileUrl,
      contentType: created.contentType,
      createdAt: created.createdAt.toISOString(),
      timestamp: created.createdAt.toISOString(),
    };
  } catch (err) {
    console.error('Error saving room message to database:', err);
    return messagePayload;
  }
};
