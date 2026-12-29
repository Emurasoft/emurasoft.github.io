# EmEditor에 포함된 매크로 (튜토리얼) {{win}}

EmEditor for Windows에는 몇 가지 매크로가 포함되어 있습니다. 이러한 매크로는 EmEditor가 설치된 폴더의 `Macros` 폴더에 있습니다. 그대로 사용할 수도 있고, 내용을 읽으면서 실제 매크로가 어떻게 만들어졌는지 알아볼 수도 있습니다.

| 매크로 | 기능 |
| --- | --- |
| `Sum.jsee` | 선택 영역에 있는 숫자의 합계를 표시합니다. **확인**을 클릭하면 합계가 복사됩니다. |
| `ValidateXml.jsee` | 문서가 올바른 XML인지 확인하고 출력 모음에 오류를 표시합니다. |
| `AutoCopy.jsee` | [**자동 복사**](../../cmd/edit/auto_copy)를 켜거나 끕니다. |
| `IPTip.jsee` | IP 주소의 국가를 표시합니다. 데이터베이스를 다운로드해야 합니다. 다운로드 주소와 폴더는 매크로의 처음 몇 줄에 있습니다. |
| `WrapTags.jsee` | [**코드 조각** 플러그 인](../../howto/plugin/plugin_snippets)을 사용하여 선택한 텍스트를 HTML 또는 XML 태그로 묶습니다. |
| `SymbolList.jsee`, `GoToDefinition.jsee`, `ParameterInfo.jsee`, `PopBrowseContext.jsee` | [**프로젝트** 플러그 인](../../howto/plugin/plugin_projects)을 사용하여 프로젝트의 함수를 다룹니다. |
| `AI.jsee` | 선택한 텍스트에 대해 OpenAI에 질문합니다. API 키가 필요합니다. EmEditor의 [**AI** 명령](../../cmd/ai/index)을 사용하는 것이 더 쉽습니다. |

## 내 매크로에 추가하려면

1. **매크로** 메뉴에서 [**사용자 지정**](../../cmd/macros/customize_macro)을 선택하고 [**내 매크로** 페이지](../../dlg/macro_customize/my_macros/index)를 엽니다.
2. **추가**를 클릭하고 매크로를 선택합니다.

## 매크로를 변경하려면

이 폴더의 파일은 변경하지 마십시오. EmEditor를 업데이트하면 파일이 바뀌기 때문입니다. 문서 폴더의 `My Macros`와 같은 자신의 폴더에 매크로를 복사하고 그 복사본을 변경하십시오.

## 참조

- [유용한 짧은 매크로 (튜토리얼)](tutorial_recipes)
- [매크로](../../howto/macro/index)
