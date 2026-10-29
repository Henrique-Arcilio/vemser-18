package exercicio05;

import java.util.Scanner;

public class Main05 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Imovel[] imoveis = new Imovel[2];

        for (int i = 0; i < imoveis.length; i++) {

            System.out.println("1 - Casa    2 - Apartamento");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.println("Endereço:");
            String endereco = scanner.nextLine();

            System.out.println("Área total(m²):");
            double areaTotal = scanner.nextDouble();

            System.out.println("Valor base:");
            double valorBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.println("Tamanho do quintal:");
                double tamanhoQuintal = scanner.nextDouble();

                System.out.println("Possui piscina? (S/N)");
                scanner.nextLine();
                boolean possuiPiscina = scanner.nextLine().equalsIgnoreCase("S");

                imoveis[i] = new Casa(endereco, areaTotal, valorBase, tamanhoQuintal, possuiPiscina);

            } else if (tipo == 2) {
                System.out.println("Número do andar:");
                int numeroAndar = scanner.nextInt();

                System.out.println("Valor do condomínio:");
                double valorCondominio = scanner.nextDouble();

                imoveis[i] = new Apartamento(endereco, areaTotal, valorBase, numeroAndar, valorCondominio);
            }
        }

        for (int i = 0; i < imoveis.length; i++) {
            System.out.println("Endereço: " + imoveis[i]);
            System.out.println("Valor final: R$" + imoveis[i].calcularValorTotalLocacao() + "\n");
        }

        scanner.close();
    }
}
