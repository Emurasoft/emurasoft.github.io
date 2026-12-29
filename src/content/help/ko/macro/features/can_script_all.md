# EmEditor의 대부분의 작업을 정의할 수 있는 매크로 (기능)

EmEditor에서 하는 작업은 거의 모두 매크로로 할 수 있습니다. 매크로는 수십 개의 개체와 수백 개의 속성 및 메서드가 있는 EmEditor 문서 개체 모델(DOM)을 사용합니다.

| 개체 | 매크로로 할 수 있는 작업 |
| --- | --- |
| [`Selection`](../selection/index) | 텍스트 읽기, 변경, 찾기 및 바꾸기, 커서 이동 |
| [`Document`](../document/index) | 줄과 셀 읽기, 정렬, 필터링, 저장 |
| [`Editor`](../editor/index) | 파일 열기, 문서 비교, 파일 검색, 명령 실행 |
| [`Window`](../window/index) | 메시지와 메뉴 표시, 스크롤 |
| [`Config`](../config/index) | 구성의 설정 읽기 및 변경 |
| [`Shell`](../shell/index) | 다른 프로그램 실행, 다른 창 조작 |

작업에 맞는 메서드가 없으면 매크로에서 EmEditor의 모든 [명령](../../cmd/index)을 실행할 수 있습니다. [EmEditor 명령 실행 (튜토리얼)](../tutorial/tutorial_command)을 참조하십시오.

작업에 맞는 메서드를 찾으려면 [작업에 맞는 메서드 찾기 (튜토리얼)](../tutorial/tutorial_tasks)을 참조하십시오.
