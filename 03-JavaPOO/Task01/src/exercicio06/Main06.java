package exercicio06;

import java.util.ArrayList;
import java.util.Scanner;

public class Main06 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        System.out.println("Quantos ingressos deseja cadastrar?");
        int quantidade = scanner.nextInt();
        scanner.nextLine();

        for(int i = 0; i < quantidade; i++){

            System.out.println("Nome do evento: ");
            String nomeEvento = scanner.nextLine();

            System.out.println("Preco base: ");
            double precoBase = scanner.nextDouble();

            scanner.nextLine();

            System.out.println("Digite VIP ou MEIA para o tipo de ingresso: ");
            String tipo = scanner.nextLine();

            if(tipo.equalsIgnoreCase("VIP")){
                System.out.println("Valor Camarote: ");
                double valorCamarote = scanner.nextDouble();
                System.out.println("Tem open Bar? (S/N)");
                scanner.nextLine();
                boolean temOpenBar = scanner.nextLine().equalsIgnoreCase("S");
                ingressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar ));
            }else{
                System.out.println("Documento Comprobatório: ");
                String documentoComprobatorio = scanner.nextLine();
                System.out.println("Percentual de desconto: ");
                double percentualDesconto = scanner.nextDouble();
                scanner.nextLine();
                ingressos.add(new IngressoMeia(nomeEvento, precoBase, documentoComprobatorio, percentualDesconto ));
            }

        }
        for(Ingresso ingresso : ingressos){
            System.out.println(ingresso);
            System.out.println("Valor final: R$" +ingresso.calcularPrecoFinal());
        }
    }
}
