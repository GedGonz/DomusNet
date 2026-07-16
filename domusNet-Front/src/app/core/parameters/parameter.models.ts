export interface Parameter {
  id: number;
  concept: string;
  amount: number;
  dateRecord: string;
  state: 'ACTIVE' | 'INACTIVE';
}

export type ParameterPayload = Pick<Parameter, 'concept' | 'amount' | 'dateRecord'> & {
  state?: Parameter['state'];
};
