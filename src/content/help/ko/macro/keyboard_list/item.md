# Item 속성 (KeyboardList 컬렉션)

지정된 인덱스의 [KeyboardItem 개체](../keyboard_item/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 **저장** 명령에 할당된 바로 가기 키의 수를 표시합니다.

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Command == 4099 ) {
		n++;
	}
}
alert( n );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
