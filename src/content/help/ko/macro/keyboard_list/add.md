# Add 메서드 (KeyboardList 컬렉션)

항목을 추가합니다.

### \[JavaScript\]

```javascript
list.Add( nKey, nFlags, nCommand );
```

### \[VBScript\]

```vbscript
list.Add nKey, nFlags, nCommand
```

## 매개 변수

`nKey`

추가할 항목의 키를 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|  |  |
| --- | --- |
| eeVirtualKey | 개체의 Key 멤버가 가상 키 코드임을 지정합니다. 이 플래그를 지정하지 않으면 개체의 Key 멤버는 문자 코드를 지정하는 것으로 간주됩니다. |
| eeShift | 바로 가기 키를 누를 때 SHIFT 키를 누르고 있어야 함을 지정합니다. |
| eeCtrl | 바로 가기 키를 누를 때 CTRL 키를 누르고 있어야 함을 지정합니다. |
| eeAlt | 바로 가기 키를 누를 때 ALT 키를 누르고 있어야 함을 지정합니다. |

`nCommand`

추가할 항목의 명령 ID를 지정합니다.

## 참고

같은 키와 플래그를 가진 항목이 이미 있으면 항목을 추가하지 않고 해당 항목의 명령을 변경합니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
