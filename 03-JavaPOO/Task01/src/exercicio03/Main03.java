package exercicio03;

import java.util.Scanner;

public class Main03 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("Escolha seu personagem: ");
        System.out.println("Guerreiro(G) - Mago(M) - Arqueiro(A)");
        String personagemEscolhido = scanner.nextLine().toUpperCase();

        System.out.println("Seu nome: ");
        String nomePlayer = scanner.nextLine();

        Personagem player = criarPersonagem(personagemEscolhido, nomePlayer);

        System.out.println("Escolha seu inimigo: ");
        System.out.println("Guerreiro(G) - Mago(M) - Arqueiro(A)");
        String inimigoEscolhido = scanner.nextLine().toUpperCase();

        System.out.println("Nome do inimigo: ");
        String nomeInimigo = scanner.nextLine();

        Personagem inimigo = criarPersonagem(inimigoEscolhido, nomeInimigo);


    }

    public static Personagem criarPersonagem(String opcao, String nome){
        int nivel;
        Personagem personagem;
        double percentualAleatorio = Math.random();

        if (percentualAleatorio >= 0.7) {
            nivel = 3;
        } else if (percentualAleatorio >= 0.5) {
            nivel = 2;
        } else {
            nivel = 1;
        }

        switch (opcao) {
            case "G":
                personagem = new Guerreiro(nome, 100, nivel, 20, 100);
                break;

            case "M":
                personagem = new Mago(nome, 100, nivel, 20);
                break;

            case "A":
                personagem = new Arqueiro(nome, 100, nivel, 20);
                break;

            default:
                System.out.println("Opção de personagem inválida");
                System.out.println("O personagem será um Guerreiro especial");
                personagem = new Guerreiro(nome, 150, 3, 40, 200);
                break;
        }
        return personagem;
    }

}
