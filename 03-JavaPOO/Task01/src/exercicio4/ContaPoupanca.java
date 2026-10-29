package exercicio4;

public class ContaPoupanca extends ContaBancaria{

    public ContaPoupanca(String titular, String numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public void sacar(double valor) {
        if(valor > super.getSaldo()){
            System.out.println("Você não pode sacar R$" + valor);
        }
        else {
            super.sacar(valor);
            System.out.println("Valor sacado: R$" + valor);
        }
    }
}
