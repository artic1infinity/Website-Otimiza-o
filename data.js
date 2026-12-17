/*
  CONTEÚDO DO SITE — edite apenas este arquivo para atualizar o conteúdo.

  Links dentro dos textos de "otimizacao":
    [texto](brevent)   -> link para o download do app com id "brevent"
    [texto](https://exemplo.com) -> qualquer endereço
  Para adicionar um app, copie um bloco de "apps" e use um id novo.
  Para adicionar um código, copie um bloco de "codigos".
*/
window.SITE = {
  boasVindas:
    "Olá! Meu nome é Victor. Criei este site com o intuito de ensinar pessoas a otimizar seus celulares e melhorar o desempenho de seus dispositivos.",

  otimizacao: [
    {
      titulo: "Impeça apps de rodar em segundo plano",
      texto:
        "Muitos apps continuam ativos mesmo depois de fechados e consomem memória e bateria. Com o [Brevent](brevent), você escolhe quais apps devem ser encerrados quando você sai deles. Isso libera memória e reduz travamentos.",
    },
    {
      titulo: "Remova apps que você não usa",
      texto:
        "Apps de fábrica que você nunca abre ocupam espaço e podem rodar em segundo plano. O [Canta Debloat](canta) remove esses apps sem precisar de root nem de computador. Ele depende do [Shizuku](shizuku) para funcionar.",
    },
    {
      titulo: "Libere memória",
      texto:
        "Feche apps que você não está usando, limpe o cache de apps pesados e reinicie o celular de vez em quando. O [Brevent](brevent) automatiza a parte de encerrar apps em segundo plano.",
    },
    {
      titulo: "Reduza os travamentos",
      texto:
        "Evite deixar o armazenamento quase cheio, mantenha o sistema e os apps atualizados e use poucos apps com a mesma função. Remover apps desnecessários com o [Canta Debloat](canta) também ajuda.",
    },
    {
      titulo: "Cuidado ao remover apps do sistema",
      texto:
        "Remover um app essencial pode causar instabilidade. No [Canta Debloat](canta), siga os avisos e as recomendações exibidas para cada app e remova poucos de cada vez.",
    },
  ],

  apps: [
    {
      id: "brevent",
      nome: "Brevent",
      funcao: "Controla apps em segundo plano",
      descricao:
        "Encerra ou coloca em espera os apps que você escolher quando você sai deles, sem precisar de root. Precisa da depuração USB ou sem fio ativada nas opções do desenvolvedor.",
      link: "https://www.apkmirror.com/apk/jianyu-studio/brevent/",
      rotulo: "Baixar Brevent",
    },
    {
      id: "canta",
      nome: "Canta Debloat",
      funcao: "Remove apps desnecessários",
      descricao:
        "Desinstala apps pré-instalados ou comuns sem root, direto do celular. Mostra recomendações para indicar o que é mais seguro remover. Precisa do Shizuku ativo.",
      link: "https://github.com/samolego/Canta/releases",
      rotulo: "Baixar Canta Debloat",
    },
    {
      id: "shizuku",
      nome: "Shizuku",
      funcao: "Dá acesso avançado a outros apps",
      descricao:
        "Permite que apps como o Canta usem recursos avançados do sistema sem root. Você ativa o Shizuku uma vez por depuração sem fio ou por computador.",
      link: "https://shizuku.rikka.app/download/",
      rotulo: "Baixar Shizuku",
    },
  ],

  codigos: [
    {
      nome: "Ativar o Brevent pelo computador",
      comando: "adb -d shell sh /data/data/me.piebridge.brevent/brevent.sh",
      descricao:
        "Inicia o servidor do Brevent via ADB, com o celular conectado por USB e a depuração USB ativada. Se houver mudança, confira o comando atual em brevent.sh.",
    },
    {
      nome: "Limpar o cache de todos os apps",
      comando: "pm trim-caches 999G",
      descricao:
        "Apaga arquivos de cache dos apps para liberar armazenamento. Execute em um shell ADB.",
    },
    {
      nome: "Otimizar apps em segundo plano",
      comando: "cmd package bg-dexopt-job",
      descricao:
        "Executa agora a otimização de apps que o Android faria sozinho ao carregar o celular. Pode levar alguns minutos e esquentar o aparelho.",
    },
    {
      nome: "Acelerar as animações",
      comando:
        "settings put global window_animation_scale 0.5; settings put global transition_animation_scale 0.5; settings put global animator_duration_scale 0.5",
      descricao:
        "Reduz o tempo das animações para o sistema parecer mais rápido. Use 1 no lugar de 0.5 para voltar ao padrão.",
    },
  ],
};
