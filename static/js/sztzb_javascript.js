var mobilewidth = 1190;


// 手机弹出导航菜单
$(function(){
	if( $(window).width()<mobilewidth ){
		$(".header .menu-btn").click(function(){
			if($(".main-filter").is(":hidden"))	{
				navopen();
			}else{
				navclose();
			}
		});
		$(".main-filter").click(function(){
			navclose();
		});
	}
});
function navopen(){
	$(".wrapper").addClass("shiftLeft");
	$(".main-filter").fadeIn(150);
	touchstop();
}
function navclose(){
	$(".wrapper").removeClass("shiftLeft");
	$(".main-filter").fadeOut(150);
	touchmove();
}


// 禁止滚动
var touchmo=function(e){e.preventDefault();};
function touchstop(){
	document.body.style.overflow='hidden';
	document.addEventListener("touchmove",touchmo,false);
}
function touchmove(){
	document.body.style.overflow='';
	document.removeEventListener("touchmove",touchmo,false);
}


// 导航卡屏
$(function(){
	if( $(window).width()>=mobilewidth ){
		fixedTop($('.mainnav'),$('.navbrace'),0);
	}
});
function fixedTop(obj,brace,objTop){
	if( objTop==0 ){
		var height = obj.offset().top;
	}else{
		var height = objTop;
	}
	$(window).resize(function(){
		height = obj.offset().top;
		objFixed(obj,height,brace);
	});
	$(window).scroll(function(){
		objFixed(obj,height,brace);
	});
	objFixed(obj,height,brace);
}
function objFixed(obj,height,brace){
	if( $(document).scrollTop() >= height  ){
		brace.show();
		obj.addClass("fixed");
	}else{
		brace.hide();
		obj.removeClass("fixed");
	}
}


// 导航显示隐藏
var windowTop1=0;
$(window).scroll(function() {
	var nav = $(".mainnav");
	if( $(window).width()>=mobilewidth ){
		var scrolls = $(this).scrollTop();
		if( scrolls>=windowTop1 && $(document).scrollTop()>200 ){
			nav.addClass('top');
			windowTop1=scrolls;
		}else{
			nav.removeClass('top');
			windowTop1=scrolls;
		}
	}
});



// 加入收藏
function AddFavorite(sURL, sTitle) {
	sURL = encodeURI(sURL);
	try {
		window.external.addFavorite(sURL, sTitle);
	} catch (e) {
		try {
			window.sidebar.addPanel(sTitle, sURL, "");
		} catch (e) {
			alert("您的浏览器不支持自动加入收藏功能，请使用Ctrl+D进行添加，或手动在浏览器里进行设置！");
		}
	}
}

// 设为首页
function SetHome(url) {
	if (document.all) {
		document.body.style.behavior = 'url(#default#homepage)';
		document.body.setHomePage(url);
	} else {
		alert("您的浏览器不支持自动设置页面为首页功能，请您手动在浏览器里设置该页面为首页！");
	}
}


// 数字长度
function PrefixInteger(num, length) {
	return (Array(length).join('0') + num).slice(-length);
}


// 侧栏菜单
$(function(){
	$(".sidebar-menu a").click(function(){
		if( $(this).siblings("ul").is(":hidden") ){
			$(this).parent("li").addClass("now");
			$(this).siblings("ul").stop().slideDown(150);
			$(this).parent("li").siblings("li").removeClass('now');
			$(this).parent("li").siblings("li").removeClass('on');
			$(this).parent("li").siblings("li").children("ul").stop().slideUp(150);
		}else{
			$(this).parent("li").removeClass("now");
			$(this).parent("li").removeClass("on");
			$(this).siblings("ul").stop().slideUp(150);
		}
	});
});


$(window).resize(function(){
	if( $(window).width()<mobilewidth ){
		window.location.reload();
	}
});











