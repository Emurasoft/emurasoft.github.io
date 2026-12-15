# FindWindow 메서드 (Window 개체)

클래스 이름 또는 창 제목(또는 둘 다)으로 자식 [Window 개체](../window/index)를 찾습니다.

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindow( strClass, strCaption )
```

## 매개 변수

`strClass`

창의 클래스 이름을 지정합니다. 이 매개 변수가 비어 있으면 모든 클래스 이름이 일치합니다.

`strCaption`

창 이름(제목)을 지정합니다. 이 매개 변수가 비어 있으면 모든 창 이름이 일치합니다.

## 참고

이 메서드는 창의 직계 자식 창만 검색합니다. 일치하는 자식 창이 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
Set wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
