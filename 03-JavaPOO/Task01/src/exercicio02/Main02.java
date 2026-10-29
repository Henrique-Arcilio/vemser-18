package exercicio02;

import java.util.Scanner;

public class Main02 {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        Veiculo[] veiculos = new Veiculo[2];

        System.out.println("========== Carro ==========");

        System.out.print("Marca: ");
        String marca = scanner.nextLine();

        System.out.print("Modelo: ");
        String modelo = scanner.nextLine();

        System.out.print("Ano de fabricação: ");
        int anoFabricacao = scanner.nextInt();

        System.out.print("Preço base: ");
        double precoBase = scanner.nextDouble();

        System.out.print("Quantidade de portas: ");
        byte quantidadePortas = scanner.nextByte();

        System.out.print("Tem ar-condicionado? (S/N): ");
        boolean temArCondicionado = scanner.nextLine().equalsIgnoreCase("S");

        veiculos[0] = new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);

        scanner.nextLine();

        System.out.println("========== Caminhao ==========");

        System.out.print("Marca: ");
        marca = scanner.nextLine();

        System.out.print("Modelo: ");
        modelo = scanner.nextLine();

        System.out.print("Ano de fabricação: ");
        anoFabricacao = scanner.nextInt();

        System.out.print("Preço base: ");
        precoBase = scanner.nextDouble();

        System.out.print("Capacidade de carga (toneladas): ");
        double capacidadeCargaToneladas = scanner.nextDouble();

        System.out.print("Quantidade de eixos: ");
        byte quantidadeEixos = scanner.nextByte();

        veiculos[1] = new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos);

        System.out.println("====================== Resultado ======================");

        for (Veiculo veiculo : veiculos) {
            System.out.println(veiculo);
            System.out.println("================================================");
        }

        scanner.close();
    }
}
