let tasks = [];

function createTask(task) {
  tasks.push({ id: +1, ...task });
  return task;
}
function getTasks() {
  return tasks;
}
function updateTask(id, newValue) {
  if(!tasks.length){
    return "Não existem tasks"
  }
  const index = tasks.findIndex((task) => task.id === Number(id));
  if(index === -1){
    return "Id não foi encontrado"
  }
  tasks[index] = { id: tasks[index].id, ...newValue };
  return "Task atualizada com sucesso"
}
function deleteTask(id) {
  if(!tasks.length){
    return "Não existem tasks"
  }
  const index = tasks.findIndex((task) => task.id === Number(id));
  if(index === -1){
    return "Id não foi encontrado"
  }
  delete tasks[index];
  return "Task deletada com sucesso"
}
module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
