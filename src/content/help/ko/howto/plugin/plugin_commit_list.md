# CommitList 플러그 인을 사용하려면

**CommitList** 플러그 인은 EmEditor Professional에 기본적으로 설치됩니다. 이 플러그 인은 Git 리포지토리의 현재 변경 내용과 커밋 기록을 표시합니다. **CommitList** 플러그 인을 사용하려면 **플러그 인** 도구 모음에서 ![CommitList](../../images/plugin_commit_list.webp)를 클릭합니다. 또는 **도구** 메뉴에서 **플러그 인**을 가리킨 다음 **CommitList**를 클릭합니다.

CommitList의 일부 기능을 사용하려면 Git이 설치되어 있고 명령 프롬프트에서 `git` 명령으로 호출할 수 있어야 합니다.

## 변경 내용 사이드바

플러그 인은 먼저 현재 문서가 **[Git](https://git-scm.com/)** 리포지토리 안에 있는지 확인합니다. 리포지토리 안에 있으면 리포지토리를 열고 리포지토리 상태를 표시합니다. 사이드바의 **Open...** 버튼을 클릭하여 다른 리포지토리를 열 수 있습니다.

현재 변경 내용과 스테이징된 변경 내용이 사이드바에 표시됩니다. 스테이징된 변경 내용은 인덱스에 추가된 변경 내용입니다. 작업 디렉터리에 대한 그 밖의 모든 변경 내용은 변경 내용 목록에 표시됩니다.

사이드바에서 변경된 파일을 마우스 오른쪽 단추로 클릭하면 해당 파일에 대한 명령이 있는 메뉴가 표시됩니다. 이 메뉴의 옵션은 다음과 같습니다.

- **View Changes**는 파일에서 변경된 내용을 편집기에서 비교하여 표시합니다. 구체적으로, 스테이징된 파일은 마지막 커밋과 인덱스 버전을, 스테이징되지 않은 파일은 인덱스 버전과 작업 트리 버전을 비교합니다.
- **Open File**은 해당 파일을 편집기에서 엽니다.
- **Stage** 및 **Unstage**는 `git add` 및 `git reset` 명령과 같습니다.
- **Undo Changes**는 스테이징되지 않은 파일에서 선택할 수 있습니다. `git checkout`을 호출하여 파일을 인덱스의 내용으로 덮어씁니다. 추적되지 않는 파일은 삭제됩니다.
- 하위 모듈이 나열되어 있으면 **Update Submodule**은 [`git submodule update --init`](https://git-scm.com/docs/git-submodule#Documentation/git-submodule.txt-update--init--remote-N--no-fetch--no-recommend-shallow-f--force--checkout--rebase--merge--referenceltrepositorygt--depthltdepthgt--recursive--jobsltngt--no-single-branch--filterltfilterspecgt--ltpathgt82308203)을 호출하여 하위 모듈의 파일을 현재 `HEAD`로 업데이트합니다.
- **Refresh**는 변경된 파일 목록을 새로 고칩니다.

CommitList는 파일 시스템을 감시하므로 리포지토리 폴더의 파일이 외부 프로그램에 의해 수정되면 사이드바가 새로 고쳐집니다.

**Pull** 버튼은 원격 리포지토리의 변경 내용을 로컬 리포지토리로 가져옵니다. **Push**는 로컬 변경 내용을 원격 리포지토리로 보냅니다. 현재 분기가 업스트림 분기와 연결되어 있지 않으면 변경 내용을 보내기 전에 업스트림 분기를 만듭니다. 이 명령들은 완료되면 상태 표시줄에 메시지를 표시합니다.

**Pull** 및 **Push** 버튼에는 업스트림 분기보다 뒤처지거나 앞선 커밋 수를 나타내는 숫자가 표시될 수도 있습니다. "Pull (1)"은 가져올 커밋이 1개 있다는 뜻이고 "Push (1)"은 보낼 커밋이 1개 있다는 뜻입니다. 메뉴의 **Autofetch** 옵션은 이 숫자를 주기적으로 업데이트하는 데 유용합니다.

**>** 버튼을 클릭하면 더 많은 명령에 액세스할 수 있습니다.

- **Refresh**는 변경된 파일 목록을 새로 고칩니다.
- **Command Output**은 이전 명령의 출력을 표시합니다.
- **Status** 명령은 `git status`의 출력을 표시합니다.
- **Fetch** 명령은 원격 추적 분기를 업데이트합니다.
- **Open Repo Folder**는 파일 탐색기에서 리포지토리 폴더를 엽니다.
- 현재 분기에 업스트림 분기가 있으면 **Open Repo Website**는 GitHub 같은 프로젝트의 소스 제어 및 공동 작업 웹 사이트를 웹 브라우저에서 엽니다.
- **Autofetch**가 활성화되어 있으면 3분마다 `git fetch`가 호출됩니다.
- **Help**는 이 페이지를 엽니다.

드롭다운 메뉴에서 현재 분기를 변경할 수 있습니다. 분기를 변경하는 것은 `git checkout branch` 명령과 같습니다. 충돌하는 변경 내용이 있으면 분기를 체크아웃할 수 없습니다.

분기 드롭다운 아래의 편집 컨트롤에 커밋 메시지를 쓸 수 있습니다. **Commit Staged**/**Commit All**을 클릭하여 스테이징된 변경 내용을 커밋하거나, 모든 변경 내용을 스테이징하고 커밋합니다. 커밋은 현재 선택된 분기에 만들어집니다.

## 커밋 목록

**Commit List** 버튼을 클릭하면 커밋 기록을 볼 수 있습니다. 커밋을 선택하면 오른쪽 패널에 커밋 세부 정보와 이 커밋에서 변경된 파일 목록이 표시됩니다. 목록에서 파일을 마우스 오른쪽 단추로 클릭하고 **Compare with Previous**를 선택하면 이 커밋에서 파일이 어떻게 변경되었는지 볼 수 있습니다.

커밋 목록에서 커밋을 마우스 오른쪽 단추로 클릭하고 **Copy**를 선택하면 커밋 세부 정보를 복사할 수 있습니다. **Browse Files At Commit**은 커밋 당시의 디렉터리 트리를 표시합니다. **Compare Commits**는 두 커밋 간의 차이점을 표시합니다.

**Checkout (--detach)**로 커밋을 체크아웃할 수 있으며, 이렇게 하면 분리된 HEAD가 만들어집니다. 커밋에서 새 분기를 만들려면 **Create New Branch...**를 선택합니다.

**Filter History…**를 클릭하여 목록을 필터링할 수 있습니다. **Filter String**을 입력하고 **Filter By** 옵션을 선택한 다음 **Filter**를 클릭합니다. 이제 커밋 목록에는 필터와 일치하는 커밋만 표시됩니다. **Filter History…** 버튼 옆의 **Cancel Filter** 버튼은 필터를 취소합니다.

왼쪽 패널에는 리포지토리의 분기 목록이 표시됩니다. 상황에 맞는 메뉴에는 분기와 관련된 명령이 표시됩니다.

- **View Branch**: 해당 분기의 커밋 목록을 표시합니다.
- **Compare Branches**: 두 분기를 선택한 경우 해당 분기 간의 파일을 비교할 수 있습니다.
- **Refresh**: CommitList 바에 표시되는 정보를 새로 고칩니다.
- **Checkout Branch**: 해당 분기로 전환합니다.
- **Create New Branch...**: 선택한 분기에서 새 분기를 만들고 새 분기를 체크아웃합니다.
- **Delete Branch**: 선택한 분기를 삭제합니다.
- **Delete Remote Branch**: 해당 분기가 추적하는 원격 분기를 삭제합니다. (`git push -v <upstream> --delete <branch>` 명령을 호출합니다.)

현재 리포지토리에 있는 파일이 편집기에서 열려 있으면 **View History For Current Document** 버튼을 선택할 수 있습니다. 이 버튼은 현재 파일의 변경 내용이 포함된 커밋을 나열합니다. 커밋을 마우스 오른쪽 단추로 클릭하면 네 가지 옵션이 표시됩니다. **Show Commit**은 기본 커밋 목록의 해당 커밋으로 이동합니다. **Compare with Previous**는 파일을 이전 리비전과 비교합니다. **Compare File at Commits**는 서로 다른 두 커밋의 파일을 비교합니다. **Compare with File in Working Tree**는 선택한 커밋의 파일과 작업 트리 버전을 비교합니다.

## 팁

- **F6** 키나 **ESC** 키를 누르면 키보드 포커스가 편집기로 돌아갑니다.
