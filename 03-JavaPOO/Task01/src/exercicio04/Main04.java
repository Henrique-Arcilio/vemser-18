package exercicio04;

public class Main04 {
    public static void main(String[] args) {

        System.out.println("===== CONTA CORRENTE =====");

        ContaCorrente corrente = new ContaCorrente("Henrique", "12345-8", 100.0, 200.0);

        System.out.println("Saldo: R$" + corrente.getSaldo());
        System.out.println("Limite restante: R$" + corrente.getLimiteChequeEspecial());
        corrente.sacar(60.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + corrente.getSaldo());
        System.out.println("Limite restante: R$" + corrente.getLimiteChequeEspecial());
        corrente.sacar(100.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + corrente.getSaldo());
        System.out.println("Limite restante: R$" + corrente.getLimiteChequeEspecial());
        System.out.println("Tentando sacar 200: ");
        corrente.sacar(200.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + corrente.getSaldo());
        System.out.println("Limite restante: R$" + corrente.getLimiteChequeEspecial());

        System.out.println();
        System.out.println("===== CONTA POUPANÇA =====");

        ContaPoupanca poupanca = new ContaPoupanca("Jonas", "67890-7", 100.0);

        System.out.println("Saldo: R$" + poupanca.getSaldo());
        poupanca.sacar(40.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + poupanca.getSaldo());
        poupanca.sacar(60.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + poupanca.getSaldo());
        poupanca.sacar(10.0);
        System.out.println("------------------------------");

        System.out.println("Saldo: R$" + poupanca.getSaldo());

        System.out.println("------------------------------");
        System.out.println("Depositando: R$ 40 reais para render 50%");
        poupanca.depositar(40.0);
        poupanca.renderRendimento(0.5);
        System.out.println("Seu saldo agora é: " + poupanca.getSaldo());

    }
}
