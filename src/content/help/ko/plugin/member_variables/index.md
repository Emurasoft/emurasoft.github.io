# CETLFrame 멤버 변수

CETLFrame 안의 이 멤버 변수들은 플러그 인의 이름과 아이콘 같은 플러그 인에 대한 정보를 EmEditor에 제공합니다. 프레임워크(etlframe.h)에서 사용하지 않는 \_MAX\_EE\_VERSION, \_MIN\_EE\_VERSION, \_SUPPORT\_EE\_STD를 제외하고, 플러그 인을 컴파일하려면 이 변수들을 모두 정의해야 합니다. \_ID로 시작하는 변수 이름에는 리소스의 ID 이름이 필요합니다.

|     |     |
| --- | --- |
| **식별자** | **설명** |
| \_IDS\_NAME | 플러그 인 사용자 지정 창에서 이름으로 표시됩니다. |
| \_IDS\_MENU | 도구 > 플러그 인 메뉴에 표시됩니다. |
| \_IDS\_STATUS | 플러그 인 도구 모음의 도구 설명과 상태 표시줄에 표시됩니다. |
| \_IDS\_VER | 플러그 인 사용자 지정 창에서 버전으로 표시됩니다. |
| \_USE\_LOC\_DLL | 지역화된 리소스를 로드할 위치를 지정합니다. LOC\_USE\_PLUGIN\_DLL (0): 플러그 인 DLL 안의 리소스. LOC\_USE\_LOC\_DLL (1): 플러그 인의 mui 하위 폴더에 둔, 다국어 사용자 인터페이스용 리소스를 포함하는 별도의 DLL. LOC\_USE\_EMEDLOC\_DLL (2): EmEditor 언어 DLL(emedloc.dll). |
| \_IDB\_BITMAP | 16비트 색, 16x16 px. 모든 도구 모음 색상표와 크기에서 기본 아이콘으로 사용할 비트맵 이미지입니다. EmEditor가 아이콘을 로드하지 못하면 그림판에서 내보내 보십시오. 다음 아이콘 이미지는 다양한 도구 모음 설정에서 최적으로 표시하기 위해 사용됩니다. |
| \_IDB\_16C\_24 | 16비트 색, 24x24 px. |
| \_IDB\_TRUE\_16\_DEFAULT | 트루 컬러(24 또는 32비트), 16x16 px. |
| \_IDB\_TRUE\_16\_HOT | 트루 컬러, 16x16 px. 커서를 아이콘 위에 올려놓았을 때 이 이미지가 표시됩니다. |
| \_IDB\_TRUE\_16\_BW | 트루 컬러, 16x16 px, 흑백. 플러그 인을 사용할 수 없을 때 표시됩니다. |
| \_IDB\_TRUE\_24\_DEFAULT | 트루 컬러, 24x24 px. |
| \_IDB\_TRUE\_24\_HOT | 트루 컬러, 24x24 px. 커서를 아이콘 위에 올려놓았을 때 이 이미지가 표시됩니다. |
| \_IDB\_TRUE\_24\_BW | 트루 컬러, 24x24 px, 흑백. |
| \_MASK\_TRUE\_COLOR | 트루 컬러 아이콘에서 투명해지는 색입니다. 이 값은 RGB(r,g,b)로 설정합니다. |
| \_ALLOW\_OPEN\_SAME\_GROUP | 플러그 인이 EmEditor가 같은 그룹에서 새 파일을 여는 것을 허용하면 TRUE입니다. |
| \_ALLOW\_MULTIPLE\_INSTANCES | 플러그 인이 여러 인스턴스를 지원하면 TRUE입니다. 플러그 인을 둘 이상의 프레임에서 동시에 실행할 수 있게 하려면 이 메시지가 TRUE를 반환해야 합니다. 여러 인스턴스가 실행 중일 때는 전역 변수가 공유된다는 점에 유의하십시오. |
| \_MAX\_EE\_VERSION | 지원하는 EmEditor의 최신 버전 번호 \* 1000입니다. EmEditor에서는 사용되지 않습니다. |
| \_MIN\_EE\_VERSION | 지원하는 EmEditor의 가장 오래된 버전 번호 \* 1000입니다. EmEditor에서는 사용되지 않습니다. |
| \_SUPPORT\_EE\_PRO | EmEditor Professional을 지원하면 TRUE입니다. EmEditor에서는 사용되지 않습니다. |
| \_SUPPORT\_EE\_STD | EmEditor Standard를 지원하면 TRUE입니다. EmEditor에서는 사용되지 않습니다. |
| \_USE\_CUSTOM\_BAR | 플러그 인이 사용자 지정 바를 표시하면 TRUE입니다. 이 경우 플러그 인은 [사용자 지정 막대 옵션](../../cmd/window/pane_menu) 메뉴에 다른 바와 함께 표시됩니다. |
