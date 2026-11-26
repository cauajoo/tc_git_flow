# Git Flow

Repositório de testes para treinar os comandos de Git, GitHub e GitFlow.

## Configuração inicial

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
git config --list                 # ver configurações
```

## Criar / clonar repositório

```bash
git init                          # cria um repositório na pasta atual
git clone <url-do-repositorio>    # baixa um repositório do GitHub
git remote add origin <url>       # liga a pasta local ao GitHub
git remote -v                     # mostra os remotos configurados
```

## Status, adicionar e commitar

```bash
git status                        # mostra o que mudou
git add arquivo.txt               # adiciona um arquivo ao próximo commit
git add .                         # adiciona todos os arquivos alterados
git commit -m "mensagem"          # cria o commit
git log --oneline                 # histórico resumido
git diff                          # mostra as alterações ainda não adicionadas
```

## Enviar e receber (push / pull)

```bash
git push -u origin main           # primeiro push (liga a branch local à remota)
git push                          # pushes seguintes
git pull                          # baixa e junta as alterações do remoto
git fetch                         # só baixa, sem juntar
```

## Branches

```bash
git branch                        # lista branches
git branch nova-branch            # cria uma branch
git checkout nova-branch          # troca de branch
git switch nova-branch            # troca de branch (forma nova)
git checkout -b nova-branch       # cria e já troca
git switch -c nova-branch         # cria e já troca (forma nova)
git merge nova-branch             # junta nova-branch na branch atual
git branch -d nova-branch         # apaga branch local
git push origin --delete nova-branch   # apaga branch remota
```

## Consertar / corrigir commits

```bash
git commit --amend -m "nova mensagem"   # corrige a mensagem do último commit
git add esquecido.txt
git commit --amend --no-edit            # adiciona arquivo esquecido ao último commit
git restore arquivo.txt                 # descarta alterações não commitadas
git restore --staged arquivo.txt        # tira o arquivo do "add"
git reset --soft HEAD~1                 # desfaz o último commit, mantém as alterações
git reset --hard HEAD~1                 # desfaz o último commit e APAGA as alterações
git revert <hash>                       # cria um commit que desfaz outro (seguro após push)
git push --force-with-lease             # envia depois de amend/reset em commit já enviado
```

## Stash (guardar alterações temporariamente)

```bash
git stash                         # guarda as alterações
git stash list                    # lista o que foi guardado
git stash pop                     # traz de volta
```

## GitFlow

Branches do GitFlow:
- `main`: código em produção
- `develop`: integração das funcionalidades
- `feature/*`: novas funcionalidades (saem de develop)
- `release/*`: preparação de versão (sai de develop, vai para main e develop)
- `hotfix/*`: correção urgente (sai de main, vai para main e develop)

```bash
git flow init                             # inicia o GitFlow no repositório
git flow feature start cadastro           # cria feature/cadastro
git flow feature finish cadastro          # junta em develop
git flow release start 1.0.0              # cria release/1.0.0
git flow release finish 1.0.0             # junta em main e develop e cria a tag
git flow hotfix start correcao            # cria hotfix/correcao
git flow hotfix finish correcao           # junta em main e develop
git push origin --all                     # envia todas as branches
git push origin --tags                    # envia as tags
```

Sem a extensão git-flow, o mesmo com Git puro:

```bash
git checkout -b develop main
git checkout -b feature/cadastro develop
git checkout develop
git merge --no-ff feature/cadastro
```

## Padrão de mensagens de commit

- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação
- `style:` formatação/estilo
- `refactor:` refatoração
