# Remove 메서드 (KeyboardList 컬렉션)

바로 가기 키를 제거합니다.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 바로 가기 키 Ctrl+Shift+F11을 제거합니다. 항목을 제거하면 그다음 항목의 번호가 바뀌므로 루프는 끝에서부터 시작합니다.

```javascript
cfg = document.Config;
list = cfg.Keyboard.List;
for( i = list.Count; i >= 1; i-- ) {
	item = list.Item( i );
	if( item.Key == 0x7A && item.Flags == ( eeVirtualKey | eeCtrl | eeShift ) ) {
		list.Remove( i );
	}
}
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
