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
        mostrarInfoDaPartida(player, inimigo);

        while (player.getVida() > 0 && inimigo.getVida() > 0) {
            System.out.println("Aperte enter para atacar");
            scanner.nextLine();

            int danoPlayer = player.atacar();
            System.out.println(player.getNome() + " atacou " + inimigo.getNome() + ", causando " + danoPlayer + " de dano.");
            inimigo.receberDano(danoPlayer);

            if (inimigo.getVida() <= 0) {
                break;
            }

            int danoInimigo = inimigo.atacar();
            System.out.println(inimigo.getNome() + " atacou " + player.getNome()+  "causando " + danoInimigo + " de dano.");
            player.receberDano(danoInimigo);


            System.out.println("Vida do jogador: " + player.getVida());
            System.out.println("Vida do inimigo: " + inimigo.getVida());
        }

        System.out.println("===== FIM =====");

        if (player.getVida() > 0) {
            System.out.println(player.getNome() + " venceu!");
        } else {
            System.out.println(inimigo.getNome() + " venceu!");
        }

        scanner.close();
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


    public static void mostrarInfoDaPartida(Personagem player, Personagem inimigo) {
        System.out.println("===== VOCÊ =====");
        System.out.println("Nome: " + player.getNome());
        System.out.println("Nível: " + player.getNivel());
        System.out.println("Vida: " + player.getVida());
        System.out.println("Dano base: " + player.getDanoBase());

        System.out.println("===== INIMIGO =====");
        System.out.println("Nome: " + inimigo.getNome());
        System.out.println("Nível: " + inimigo.getNivel());
        System.out.println("Vida: " + inimigo.getVida());
        System.out.println("Dano base: " + inimigo.getDanoBase());
    }

}
