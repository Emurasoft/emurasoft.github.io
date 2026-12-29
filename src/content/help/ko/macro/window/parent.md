# Parent 속성 (Window 개체)

부모 창 개체를 반환합니다.

### \[JavaScript\]

```javascript
w = wnd.Parent;
```

### \[VBScript\]

```vbscript
Set w = wnd.Parent
```

## 참고

이 속성은 읽기 전용입니다. 창에 부모 창이 없으면 이 속성은 null(VBScript에서는 Nothing)을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 텍스트 영역이 들어 있는 창의 제목을 표시합니다.

```javascript
wnd = Window.FindWindow( "EmEditorView", "" );
alert( wnd.Parent.Caption );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
