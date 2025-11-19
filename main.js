// const validateTypes = ["ERROR", "WARNING", "INFO", "DEBUG"];

// function log(type, message) {
//   if (validateTypes.includes(type)) {
//     console.log(`[${type}] ${message}`);
//   } else {
//     throw new Error(`Неверный тип сообщения "${type}"`);
//   }
// }

// log("IdfNFO", "Не удалось получить данные");

// try {
//   const data = openConnection();
//   try {
//     console.log(data.getData());
//   } catch (e) {
//     console.log(`Ошибка при получении данных: ${e.message}`);
//   } finally {
//     data.close();
//   }
// } catch (e) {
//   console.log(`Ошибка при открытии соединения: ${e.message}`);
// }
