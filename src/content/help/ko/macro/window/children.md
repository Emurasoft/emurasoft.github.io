# Children 속성 (Window 개체)

자식 창을 나타내는 [`Windows` 컬렉션](../windows/index)을 반환합니다.

### \[JavaScript\]

```javascript
wnds = wnd.Children;
```

### \[VBScript\]

```vbscript
Set wnds = wnd.Children
```

## 참고

이 컬렉션에는 직계 자식 창뿐만 아니라 모든 하위 창이 포함됩니다.

## 예시

### \[JavaScript\]

다음 예시는 EmEditor 창 안에 있는 창의 클래스 이름을 나열합니다.

```javascript
OutputBar.Visible = true;
wnds = Window.Children;
for( i = 1; i <= wnds.Count; i++ ) {
	OutputBar.writeln( wnds.Item( i ).ClassName );
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
