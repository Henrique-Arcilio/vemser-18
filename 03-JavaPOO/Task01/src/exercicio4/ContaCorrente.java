package exercicio4;

public class ContaCorrente extends ContaBancaria {
    private double limiteChequeEspecial;

    @Override
    public void sacar(double valor) {

        if(valor > getSaldo()){
            double valorRetiradoDoLimite = valor - getSaldo();
            if(limiteChequeEspecial >= valorRetiradoDoLimite){
                super.sacar(getSaldo());
                System.out.println("Foi sacado: " + getSaldo());
                limiteChequeEspecial -= valorRetiradoDoLimite;
                System.out.println("Limite de cheque utilizado: " + valorRetiradoDoLimite);
            }
            else {
                System.out.println("Você não possui limite para sacar essa quantia");
            }
        }else {
            super.sacar(valor);
            System.out.println("Foi sacado: " + getSaldo());
        }

    }

    public ContaCorrente(String titular, String numeroConta, double saldo, double limiteChequeEspecial) {
        super(titular, numeroConta, saldo);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }


}
