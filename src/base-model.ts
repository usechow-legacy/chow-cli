type BaseModel<T> = {
  readAll: () => Array<T>;
  readOne: (id: number) => T;
  create: (model: T) => T;
  update: (id: number, model: T) => T;
  delete: (id: number) => void;
};

export default BaseModel;
