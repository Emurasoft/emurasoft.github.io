# Key 속성 (KeyboardItem 개체)

키를 가상 키 코드 또는 문자 코드로 지정합니다.

### \[JavaScript\]

```javascript
key = item.Key;
item.Key = key;
```

### \[VBScript\]

```vbscript
key = item.Key
item.Key = key
```

## 참고

대부분의 바로 가기 키는 [가상 키 코드](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)를 사용합니다. 예를 들어 F1은 0x70, A는 0x41, 1은 0x31입니다. 이 경우 [`Flags` 속성](flags)에 eeVirtualKey가 포함됩니다.

## 예시

### \[JavaScript\]

다음 예시는 F5 키에 할당된 명령을 찾습니다. 0x74는 F5의 가상 키 코드입니다.

```javascript
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	item = list.Item( i );
	if( item.Key == 0x74 && item.Flags == eeVirtualKey ) {
		alert( item.Command );
	}
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
