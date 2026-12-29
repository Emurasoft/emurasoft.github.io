# Flags 속성 (KeyboardItem 개체)

Ctrl, Shift와 같이 함께 누르고 있을 키와, `Key`가 가상 키 코드인지 여부를 지정합니다.

### \[JavaScript\]

```javascript
n = item.Flags;
item.Flags = n;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 매개 변수

`n`

다음 값의 조합을 선택합니다.

|  |  |
| --- | --- |
| eeVirtualKey | 개체의 Key 멤버가 가상 키 코드임을 지정합니다. 이 플래그를 지정하지 않으면 개체의 Key 멤버는 문자 코드를 지정하는 것으로 간주됩니다. |
| eeShift | 바로 가기 키를 누를 때 SHIFT 키를 누르고 있어야 함을 지정합니다. |
| eeCtrl | 바로 가기 키를 누를 때 CTRL 키를 누르고 있어야 함을 지정합니다. |
| eeAlt | 바로 가기 키를 누를 때 ALT 키를 누르고 있어야 함을 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 Alt 키를 사용하는 바로 가기 키의 수를 표시합니다.

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Flags & eeAlt ) {
		n++;
	}
}
alert( n );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
