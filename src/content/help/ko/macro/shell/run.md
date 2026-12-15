# Run 메서드 (Shell 개체)

새 프로세스에서 프로그램을 실행합니다.

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] )
```

## 매개 변수

`strCommand`

명령을 지정합니다. 일반적으로 프로그램 파일의 전체 경로와 이름입니다.

`nWindowStyle`

프로그램 창의 표시 방법을 나타내는 정수 값을 지정합니다. 이 매개 변수는 생략할 수 있습니다. 이 매개 변수는 다음 값 중 하나일 수 있습니다.

|     |     |
| --- | --- |
| 값 | 설명 |
| 1 | 창을 활성화하고 표시합니다. 창이 최소화되거나 최대화되어 있으면 시스템이 원래 크기와 위치로 복원합니다. |
| 2 | 창을 활성화하고 최소화된 창으로 표시합니다. |
| 3 | 창을 활성화하고 최대화된 창으로 표시합니다. |
| 4 | 창을 가장 최근의 크기와 위치로 표시합니다. 활성 창은 활성 상태로 유지됩니다. |

`bWaitOnReturn`

스크립트의 다음 문으로 진행하기 전에 프로그램의 실행이 끝날 때까지 스크립트가 기다릴지 여부를 나타내는 부울 값을 지정합니다. 이 매개 변수는 생략할 수 있습니다.

`strParameter`

명령줄로 전달할 매개 변수를 지정합니다. 이 매개 변수는 생략할 수 있습니다.

`strFolder`

초기 디렉터리를 지정합니다. 이 매개 변수는 생략할 수 있습니다.

## 참고

`nWindowStyle`이 0이거나 생략되면 1이 사용됩니다. `strCommand`에는 문서 파일이나 URL을 지정할 수도 있으며, 이 경우 연결된 프로그램으로 열립니다. 프로그램을 실행할 수 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( "C:\\Windows\\calc.exe", 1 );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( "C:\Windows\calc.exe", 1 )
```

## 반환 값

`bWaitOnReturn`이 true이면 프로그램의 반환 코드를 반환합니다. `bWaitOnReturn`이 false이면 반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
