# 플러그 인 자동 테스트 (튜토리얼)

플러그 인을 변경할 때마다 여전히 모든 종류의 텍스트에서 작동하는지 확인해야 합니다. 매크로를 사용하면 몇 초 만에 확인할 수 있습니다. {{win}}

## 매크로

다음 매크로는 [텍스트 읽기 및 변경 (튜토리얼)](text)의 첫 번째 예시를 테스트합니다. 이 예시는 선택한 텍스트를 따옴표로 묶습니다. 매크로를 서명(BOM)이 있는 UTF-8 파일 `test.jsee`로 저장하십시오.

```js
#language = "V8"
// 여러 텍스트로 플러그 인을 실행하고 결과를 파일에 씁니다.
const FOLDER = ScriptFullName.replace(/[^\\]*$/, "");   // 이 매크로가 있는 폴더
const PLUGIN = FOLDER + "x64\\Debug\\MyPlugin.dll";
const RESULT = FOLDER + "result.txt";
let strLog = "";
let nFailed = 0;

function test(strName, strText, strExpected) {
  editor.NewFile();
  document.write(strText);
  document.selection.SelectAll();
  editor.ExecutePlugin(PLUGIN, eePluginAbsolutePath);
  const bOK = (document.Text == strExpected);
  if (!bOK) nFailed++;
  strLog += `${bOK ? "OK    " : "FAILED"} ${strName}\r\n`;
  if (!bOK) strLog += `  expected: ${strExpected}\r\n  result:   ${document.Text}\r\n`;
  document.Saved = true;   // 문서를 닫을 때 묻지 않음
  document.close();
}

test("one word", "abc", "\"abc\"");
test("Japanese", "日本語", "\"日本語\"");
test("two lines", "a\r\nb", "\"a\r\nb\"");

editor.NewFile();
document.write(strLog + `failed: ${nFailed}\r\n`);
document.Save(RESULT);
editor.ExecuteCommandByID(4119);   // 모든 문서와 EmEditor를 닫음
```

이 매크로는 DLL 파일이 매크로 폴더 아래의 `x64\Debug` 폴더에 있다고 가정합니다. 프로젝트가 다른 폴더에 DLL 파일을 만들면 `PLUGIN`을 변경하십시오. DLL이 EmEditor의 `PlugIns` 폴더에 없으므로 `eePluginAbsolutePath` 플래그가 필요합니다.

`test` 함수는 텍스트가 있는 문서를 만들고, 모두 선택하고, 플러그 인을 실행한 다음, 문서를 예상한 텍스트와 비교합니다. 그러면 `result.txt` 파일에 테스트마다 한 줄씩 결과가 기록됩니다.

```text
OK     one word
OK     Japanese
OK     two lines
failed: 0
```

## 매크로를 실행하려면

1. 플러그 인을 빌드하고 [**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)에서 한 번 추가합니다. `ExecutePlugin`은 이 목록에 있는 플러그 인만 찾습니다.
2. 다음 명령을 실행합니다.

```text
"C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

3. EmEditor가 닫히면 `result.txt`를 엽니다.

`/sp`를 사용하면 EmEditor가 별도의 프로세스로 시작되므로, 테스트가 열려 있는 다른 문서를 변경하지 않습니다. `/mf`는 매크로를 실행합니다. Visual Studio의 프로젝트 속성에서 **빌드 이벤트 > 빌드 후 이벤트**에 이 명령을 추가하면 빌드할 때마다 테스트가 실행됩니다.

## 테스트해야 할 항목

- 빈 문서와 빈 줄
- 여러 줄을 선택한 경우와 아무것도 선택하지 않은 경우
- 이모지처럼 `WCHAR` 두 개로 이루어진 문자
- 개행이 LF인 파일과 CSV 파일
- 플러그 인을 실행한 후의 **실행 취소**

메시지 상자나 대화 상자를 여는 플러그 인은 테스트를 멈추게 합니다. 사용자가 플러그 인을 실행할 때만 이러한 상자를 표시하십시오. 매크로에서는 플러그 인을 실행하는 대신 [`ExecutePlugin`](../../macro/editor/editor_executeplugin)의 `eePluginUserMessage` 플래그로 메시지를 보낼 수 있습니다. [매크로 및 플러그 인과 데이터 교환 (튜토리얼)](messages)을 참조하십시오.

## 계산을 따로 테스트하려면

문자열 변환처럼 EmEditor가 필요 없는 부분은 `std::wstring` 매개 변수를 사용하는 함수로 만드십시오. 그러면 일반 테스트 프로젝트에서 EmEditor 없이 테스트할 수 있습니다. 샘플 [CharacterCount](https://github.com/Emurasoft/CharacterCount)에서는 GoogleTest로 이렇게 합니다.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [플러그 인이 작동하지 않으면 (튜토리얼)](troubleshoot)
- [명령 줄에서 매크로 실행 (튜토리얼)](../../macro/tutorial/tutorial_commandline)
- [명령 줄에서 빌드 (튜토리얼)](command_line)
