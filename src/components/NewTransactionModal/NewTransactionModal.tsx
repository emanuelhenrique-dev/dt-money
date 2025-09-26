import * as Dialog from '@radix-ui/react-dialog';

import {
  ArrowCircleDownIcon,
  ArrowCircleUpIcon,
  XIcon
} from '@phosphor-icons/react';
import {
  CloseButton,
  Content,
  Overlay,
  TransactionType,
  TransactionTypeButton
} from './NewTransactionModal.styles';

export function NewTransactionModal() {
  return (
    <Dialog.Portal>
      <Overlay />

      <Content aria-describedby={undefined}>
        <Dialog.Title>Nova Transação</Dialog.Title>

        <CloseButton>
          <XIcon size={24} />
        </CloseButton>

        <form>
          <input
            name="description"
            type="text"
            placeholder="Descrição"
            required
          />
          <input name="price" type="number" placeholder="Preço" required />
          <input name="category" type="text" placeholder="Categoria" required />

          <TransactionType>
            <TransactionTypeButton $variant="income" value="income">
              <ArrowCircleUpIcon size={24} />
              Entrada
            </TransactionTypeButton>
            <TransactionTypeButton $variant="outcome" value="outcome">
              <ArrowCircleDownIcon size={24} />
              Saída
            </TransactionTypeButton>
          </TransactionType>

          <button type="submit">Cadastrar</button>
        </form>
      </Content>
    </Dialog.Portal>
  );
}
