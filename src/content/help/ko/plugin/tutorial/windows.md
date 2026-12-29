# 플러그 인과 여러 창 (튜토리얼)

EmEditor는 여러 창을 열 수 있으며, 모든 창이 같은 DLL을 함께 사용합니다. {{win}}

## 한 창의 데이터

프레임워크는 창마다 클래스의 개체를 하나씩 만들고, 창이 닫히면 삭제합니다. 특정 창에 속하는 데이터는 클래스에 넣으십시오.

```cpp
class CMyFrame : public CETLFrame<CMyFrame>
{
	// ...
	int m_nCount = 0;
};
```

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	m_nCount++;
	WCHAR sz[80];
	swprintf_s( sz, L"This window ran the plug-in %d times.", m_nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

창마다 고유한 횟수를 셉니다. 클래스에서 `m_hWnd`는 창(프레임)의 핸들입니다. 대부분의 함수에서 `hwndView` 대신 사용할 수 있습니다.

## 모든 창의 데이터

전역 변수와 정적 변수는 프로세스의 모든 창에서 공유됩니다. 플러그 인을 한 번에 한 창에서만 실행할 수 있으면 `_ALLOW_MULTIPLE_INSTANCES`를 FALSE로 설정하십시오.

## 개체를 찾으려면

창 프로시저나 대화 상자 프로시저에서는 창 핸들만 알 수 있습니다. 다음과 같이 프레임워크의 함수를 사용하면 개체를 가져올 수 있습니다.

```cpp
CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwnd ) );
```

`GetFrame`은 보기, 모음, 대화 상자와 같이 EmEditor 창에 속하는 모든 창에서 작동합니다. 창이 닫히는 동안에는 NULL을 반환할 수 있으므로 결과를 확인하십시오.

## 개체와 플러그 인의 종료

사용자는 EmEditor가 실행되는 동안에도 플러그 인을 제거하거나 끌 수 있습니다. `EVENT_CLOSE_FRAME`이 발생하면 플러그 인의 창을 닫고, 타이머와 스레드를 중지하고, 메모리를 해제하십시오. DLL이 언로드된 후에도 실행 중인 것이 있으면 EmEditor가 비정상적으로 종료됩니다.

## 참조

- [프레임워크 함수](../framework/index)
- [이벤트 처리 (튜토리얼)](events)
- [설정 저장 (튜토리얼)](settings)
- [플러그 인 참조의 용어](../terms)
