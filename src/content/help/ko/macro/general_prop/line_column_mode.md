# LineColumnMode 속성 (GeneralProp 개체)

줄 번호와 열 번호를 표시할 때 줄과 열을 세는 방법을 지정합니다. 구성 속성의 [**일반** 페이지](../../dlg/properties/general/index)에 있는 **줄/열 번호 표시 방식** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
nMode = object.LineColumnMode;
object.LineColumnMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.LineColumnMode
object.LineColumnMode = nMode
```

## 매개 변수

`nMode`

다음 값 중에서 선택합니다.

|  |  |
| --- | --- |
| eeLineColumnView | 줄 번호와 열 위치를 표시된 대로 셉니다. 줄이 바뀌면 바뀐 위치를 기준으로 셉니다. 열 위치는 줄이 바뀐 위치에서 1로 돌아갑니다. 전자 문자는 2로 셉니다. 워드 프로세서와 같은 표시라고 할 수 있습니다. |
| eeLineColumnLogicalA | 줄 번호와 열 위치를 실제 논리 줄 기준으로 셉니다. 줄 번호와 열 위치는 줄 바꿈 방식에 영향을 받지 않습니다. 전자 문자는 2열로 셉니다. 탭 문자는 1문자로 셉니다. |
| eeLineColumnLogicalW | 줄 번호와 열 위치를 실제 논리 줄 기준으로 셉니다. 줄 번호와 열 위치는 줄 바꿈 방식에 영향을 받지 않습니다. 전자 문자는 1열로 셉니다. 탭 문자는 1문자로 셉니다. |
| eeLineColumnTabA | 줄 번호와 열 위치를 실제 논리 줄 기준으로 셉니다. 줄 번호와 열 위치는 줄 바꿈 방식에 영향을 받지 않습니다. 전자 문자는 2열로 셉니다. 탭 문자는 공백으로 바뀐 것처럼 셉니다. |

## 참고

`nMode`가 위의 값 중 하나가 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.General.LineColumnMode = eeLineColumnLogicalW;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
