/*import { Component , Input, signal , Output , EventEmitter} from '@angular/core';

@Component({
  selector: 'app-product-details-component',
  standalone: false,
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent {
  @Input() productName="";
  @Input() productDescription="";
  @Input() productPrice :number=0;
  @Input() isAvailable=false;
  @Output() productEvent = new EventEmitter <string>;
  @Output() quantityEvent = new EventEmitter<number>();
  senddata():void{
    this.productEvent.emit(this.productName);
     this.quantityEvent.emit(this.quantity());
  }
  productImage: string = "https://tse3.mm.bing.net/th/id/OIP.OuwKSW985AQI4Ik5HZtLBAHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3";

  quantity = signal(0) ;

  discountPercentage: number = 10;

  Increase(){
    this.quantity.update(quantity=>quantity+1)
  } 

  Decrease(){
    if (this.quantity() > 0) {
    this.quantity.update(quantity=>quantity-1)
  } 
}}
*/
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../service/product.service';
import { Product } from '../models/product.model';
@Component({
  selector: 'app-product-details-component',
  standalone: false,
  templateUrl: './product-details-component.html',
  styleUrl: './product-details-component.css'
})

export class ProductDetailsComponent  {

/*  id: number = 0;

  isFound: boolean = false;*/
 productService = inject(ProductService);

  id: number = 0;

  product: Product | undefined;

 /* products = [
    {
      id: 1,
      name: "Laptop",
      description: "High-performance laptop",
      price: 750,
      category: "Electronics",
      image: "https://tse3.mm.bing.net/th/id/OIP.OuwKSW985AQI4Ik5HZtLBAHaE7",
      isAvailable: true,
      discount: 15
    },
{
      id: 2,
      name: "Smartphone",
      description: "Latest smartphone",
      price: 450,
      category: "Electronics",
      image: "https://th.bing.com/th/id/OIP.yqwZFTQavWI6C-XeFqIyUgHaEK?w=333&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: "Headphones",
      description: "Wireless headphones",
      price: 80,
      category: "Accessories",
      image: "https://tse3.mm.bing.net/th/id/OIP.9eAO6ob0wSzWThFmrRlpfQHaHa",
      isAvailable: true,
      discount: 10
    },
    {
      id: 4,
      name: "Smart Watch",
      description: "Smart fitness watch",
      price: 120,
      category: "Accessories",
      image: "data:image/webp;base64,UklGRrIYAABXRUJQVlA4IKYYAACwaACdASrJAOoAPp1Cm0olo6whp/YNQYATiWcA1slp/Z7SPoV20XPR+eVvu+8uf53Bif776QPH/9j4l+a33R7g+xz/jePPq/zS/mP40/h/4b2tf13gT83NQv2b/qeARAR+i/2v8dfZX+382vsr7AP85/sP/X9gv+l4gX3L/iftH8AP89/tP/S/y/5h/Jn/1f6/0B/Un/u/2XwF/zb+8+l3///bh+2//49zj9g//+jPPfj0cgJ//6FXtcgEn2R/jMc2hvW3+85pR6DtgidlehIhKROaYd/0Of67UkaVDE5GNZdQBN9WvoeMSwXxKHxKxq2XQdfJ64W5c7IBP7z11EVqevnd1GhtU8l3+nhZeD/C33R895z7alGELcovQ5B34J7ZpisSVVbF2ExsN0tuodx+Vq2yQSoP3Y8DdOUox94SOeK/tJmo7nBbDVD7Abk/5cSFS+B1uTEDV8wsL4qvA+pU4hyCgfsS7WH3+jXX9kajiaWzB7XQ7DbqLTrq7G/wZ8P8ZlQ+NWGzQJaiczEYtlxTVxz1OgsdcxQSXXKzBKLyLrnCt/oJbxuYRhDpRzR8aRSsLYgK8+/CalgKjLPr0km25S9kLljCJiuVl+itSBjUwIv47jGPV5P8+/Ze8Zi7KjQpz3GFHe7+xA3v7KkWs6BEpHcZWjsG6fwPBrVH5zpzcGnhWy9ox2kKF6T43Gw/M3Imyh7DBUtST79C2EPtDfjB6+nfSxXswF3T/hdlTykkSfY00rfLN+PnNnAOLgBNDul5jNJ61cpHaF0l68yBydbIs2HrY6HA9hbokwWyT2r55OtFSKk9SBb9kbDDT6eLvCzbTUTwlkNUiBeqBXPWprrIe2hS/7/mm09XEsYNMntBfPikqkoOBV6GWcrFk7OIRv2itgem4seCkMr5vyrhM6EhW0VBFcB57blbeKF9G70ReSVfTBr0AXHJDeVVdGCzjpeuF/IdaAGJOu/w7x3IS0nxEx145DPURGzHV2QhQrWQt9Z0Em2ZJIPatcgiKNP0aTvxMkrFYlUi4K+1xsbT7pA4hMIssbxMCgP2skxzGMGE/2obyiJJtq/nJRVo8vYOTztrNvH1w7ALkvsFrcmSpSXxB3FT2EvVdfIjx1zcliAA/vshgcsiXZaLDA76vVbEBgvJYUMQLXPOxONqPCyhkWg7s/BwByXvdHFdvQxe+5xFhDRCyjxV5w1nE17E7FXQ4uX2uJMvi3U3DkCuhJzhVF3THZJmWD1nrWMdB53kLSJwJ93TZGyVfTNYivpa4GN/eoAIQsRpg5m9tcz2e1sefU2fMR6hjuqIST/B4jfbLNmh8wNsWNTYaEFeueAeQN8t72AL5A/ro+HdYEEqzFgWMYrSWXJ9gS+3X8+8eC9JVeS37c+ak3TfXpD2cFPxojeoYD2Gk3oy3qylSloga5HBgpKP/SrDN5GkqcMFwsTNXyCa5c+BBKIXZXg4a1HI1r5YW1ok16w7CcTEPKCA/UGBdykAkfaoyH6kfnogWDgwKSqIABQkJ38ygiprJ05J66vY3up2uPvdqVnY6mrf4wQQLP1g8LVgTjIJ4o2Dbc6K86igl0/9/uhprobt58zrcsh6ZQTvgh2FsLXsd3sJxDUg134USCzT23bd8BqbZ+OkJg8P1xV15WK/yg+kLG4VEChe8yi6zUgJWruzgZjlpOSrc7BHhtaTi1KwtI+VvxeFXYWyqp/fmIFcmNTn8re2XFlnyMQjZrKbZDhbc4lTLckbZFdcwqEArwPK1PUkGWZCL8WQckXWwGAhXfeUppTUobDqAJaVFlevCgIOwZdLEkw3LsuI4zsRZ04eQWJyrvOb6c0/75xjJw6pln1YohJ5SesFEEWiMTQY3yqSzXssUJ/b1ijGV/bkQ0V9EvYZ7CqTlRdX8ju7OEwwFaXlDO690mVHYWdSxfwuXQ62xKwjTu7EjZTPZojDpU4JGGXiZJimDwB0gOBoBNRursz3O8o+Y5ojI2aWv0KNMoPPEplrjQViYO/cOpMsaMD+J+pHtydecPlOqW+DgybHVVQ3IYLu+3o9pCW05JlNlIU2IKRZ+b6RJCFe2qANdA5//zRSd8CwJ9XNu11RyuD+LU/aVGsf8Az1Ey1Ni9pJ+lEmgSWDtj3EPSnO0x+klHZJIXicR9i5v+4ZyKnG24NFWVLZkRpfdNGamsM5jvJHBYUtJv48gLpi3qjLfERPf6EWs1uH5IF2ZcEo5V4+H3xQx5p4+bk2emwUZpf/mJJ3HXniWM6KzDnXnNVyRh86Ijt/NcJjGB7cjxp51B5kCOaVzvAM0XpNcIUTnrcTkmk1u6UG+5zveCCiN0bC+9OMyx7YXZK/RoNzgg0jf5ZFKvGmHT99CWGVKrgv4xcWLYvXZjQqwHWXr8ue8jf1Qu3hI87haTVuNTFO0HH21fd9eKyPUgfK5mUo3ZWEWMnWF8jw7JAi+oIXwXXJdVRNIBygLHJjWyn1nZGnIRctnKxN0Oo0KHedvsLjPLXUxtwAClrmAjQLt4Wv7lWwNEktu4GvsZc5B9Ly8K614a+gavUAL1j0DCzqW/Uw3JbkCsgbkC0LhLhn2AMLhL6WYIuYNuOJWc78FAow/9vvFBm0f4yxyT/ilbG50B0RckR64e9aAv4VhPF6FlY0IfnKcdWGzBpZEmPOp3oRxPYJbIX+oNOU58OxaTECgLBqunxW/46ebB53Wu/f0A7Amz9o8RmCL0FaOxPnLdkl4CoYZfl7o6LCdQNFAPx2SMA4IYM0Nxygj83/g7BC3NtVUFNBSAu1deOLDbOpLKskVWZiFZBpS/dBQQn8jqfjC7otXlRDX6Lk/KousadwtyGMF4FSi/07j4TNn7aasgvEHXCOKEGl23RrXGuqYqM27ZIIs9rWndKPQDfztJBrDAGHpfY7qF9xG0qCcSy2pSriDgWb0vUMVpud+BCI9QZmXYhqlhIn6+FcBgWwJL2QJyH1A1ntAzhj5jYWkRgqdqDXkxik0DRVWdAIPAinUrymI+KG0O01C2Az8Pvx9EPV1LL+zXG2eqFJlgKmNnnpHK8TAwZKegBn0uf7bDAVLhu8Mi8cTmwKKjY2iZI+AGbAz4CJsWB+0LoiyBnJhNGIRaSg7jfD4xiP3aLMHfYPnGtFUr4kKPGX027SiELuiErhnr4cdjK7rfl0jN7L1LsZ7SJZFnKPjXr1DKVNhARpmwaMndlrvGZ9pCkXFA5WzP1sFrKsFXTXnDh7+wIsFEH4Eu6dfiVfm4PNRUh/HPH5gwXNFA+UpFfaxIU9ZnijpfpsUXINWpjIb8MYtCRFEtzUZaR/sl1TAS2dBK1Ras6KK9yA3pSifnq3w4ZUbucvQh8MwJN9QxMovDqGx5PVzaF5DezMXCccr2lanhAoSQp0wBy3PgQO2O9ixZbQZ+5MoJYaW4dvdhGQf0ZEo096egqCvrIRdFN+L2AwBMfssHSQgeAKXesK+2VmnxkAN+3LqBeF8kHzG9of177aDhS0uBM/V+u8YiYmtfvkemFO+O3fYgfp04TFtWWG7iWmIamIBpxkWiRhYeFG6Wru/PKHAN/oN81ciLRlm3xkx4z9VhJ3LyxDSA0DDS4525L2olJcvGZL0M8m10TDXAee2q27RcYypoKGPkWHkJgenIcLGR/5b3jjM/53fSqqU50IQlOy13k0y9Suqlwa9bQ1eiO6gubtOewTdz+ZB2zWp2tNit3OJ8t9IejWD+OAIRpgXvoZASJ/QbB9ngcDcG4bWqCHHT5vgfVrzGwpqFpm1PQWzB4Pk0e+R/NPS82jB4hCLPGOtqBWwnglgu+DD9+164YNQcEuRs9iiPbYAMN6zW3fEbHstwG/FnIDNUkW/IhG0QKbHKEIl/keEob2sTLKCA1Mhz9glcCeZQCaY9VP4xYFt86EOjzy16eZpJLJDuMu4SBDb1uTZOrugMbWf/+M5hxjNC0t2CXQfyu5fwadtw61WU4j02KCJvSJAfwwegm5QmiQAf9pgInM7w59pV83wfZQlOXH+jUuXXlKU7MSXNTTMCkVtu3Po6Ri7PtjOxMP6i/0qzCeGgYlqcbRcloY/37oMX8ZyALQqQUonBGNjizCx8sPJxXtVg/4uTJ2RjfcAwSnIHb+katAaA5pRAx6bJ5uHXwN3BrDTQLVBo/mf3e/cxxldakxefEWMyk8l3KWbBGv7LXAzs3vki21GNOehpyljBsdR5kiG8EVKm4VsbT+tE4TQWzIBElMCLDnGynkTidHIbHFPi5QbFtQRUdCU7VAMCiVU17C4JXoNVQ1WxI+PXPHm+MCCUYzNb68DZU9I4FjOB1ywWbxSP4u4q/mI6BsJbslFIMFGsXbY2Lbh/i+HokUuOtvKAbK7lVYP4cS7Mp1wKocgRbCKo+xCJm8O9jimPrtTWW4aXgTs6YaQvw3mb4XvOoN0tTehS45LXWVhiNMk+FZG+s8LUyiX5PHUK3U7nb1MyKP6iefKhtEPUcWFshNelNThzBFtQCeSrf2Mlj24l8r4tLFpvhIWi5qNJvuSoS8L4o2FjhzVdbAFW9RP280qEYE/BrHVD3qj4cuoV/pdGUiiLb7SBPi6OX7YXI3IAlVQ45BccLZdTR23oxkDLAVgr6eVi7kQPuFO7qnVpcz1YGo369eCl3Y4I6X7/2rKEZpoh0O1Ig2HO3kINyq4RRDRqELnlKGEdjJq4/4DxAPYvQvWMv1GbQf/js1hb8IMYifcFksSaP3dKHVT4RoG6vhsvvfZNmHA6coSz2XhxaLK3xXEBl3WrCuoUURpk1/6NNPhPa6BGoxSLeC4n9lFYTYQQ3qiN9QKgko7vgTz/U5ytbdDbl3IW6uDPcT9+ohgPUOyPCzkV2GYprlqECKl5SnOxnaZdB94W5EGKkDb4na7nIyBtwQ3ys0Bw2KSgOgFJK5qJ0DyKNEDcgAxYCZbaDNs275//jZhlvffV9vU7nWJgy5ScdYb3SblpVRRsUZbwpBC1XdHFnGp0VTl2yo81xhSkpAKqoBAiORsWdxGLc004Xdh7TbkhbD614p86FdheRBWWEM8Qe3OeKHvL2yNVp/IBuNjWNlhffBcZe8ylPCqzWk+HjnVunc7RplrdA7l6PQfW3fxbyZg3V6DRkgB9PtW54AoBp8A51XCXEZ4hIKttuy6svlkyaWrruJI8hKvVS4nYGhUJ/kAi2SZps3UNy8HrVwwwBiu5ESDAgYG9m0kf4brZuBqMuGN0DF/4vzvL/gxvXlZk1fw1wveLs77LMxGDkqoWctd6P/zdKnKbJH8hrhKJDXNKxWZFoWxGyngsI/IDluRX6rOt8PIbdvhfxKm84SdgYMmsMP0eXkWBgaZ8o86w51rufk0ghhopc9zKUPkU+9bZ8NkiLbStLs4V4d6O5zKReIXSig17DHNcOFmJP8BzdqXQcxahSKmS8kBBfO4uIpQan2jDMDm7eXyJMj3uhsQ4Hez3TgOgbNFGxdv+IsbtkNOlj+f9EQa4m7L60Qu7h+Lyrv5Z3TBkNlmOZFC2JDd/u/RaXthex346SYBp/P/420oPnhv78qv0VEVcN2LDQNEeZe6YiwT/YVlBALsZ0agDN09LojA9j9pt992eBuvx/Cc08Dp3oqyWb9yiFhS1YsanBz7FxaPCBQVAphQ6qIvEUPnHPPwMlgkRkgVtrOYS3ztOhwHJrocg7VSbpRqFvXwAE8SgsxeJPiuutr3FN4k8pQCSCz0n7ghhkv0aw/HBPmKEshpq8tonfjQ5SloKOFCP4Y9WuejTpJzl+jWR4KPkMWFpscDtURWWEk11fUPI9x0fmWVAMU+Rvma+EQusgYblbAkZWMmRGOph1rDjPqcKb/cC6AK2/V1Sj6bQOYVLh1wOnfNogzZgJ/kmchAH8xZ/KkmDgb38jCiHhedfwekLzzVzuh//mC4NX3ysgvERWZ/n1r0EB39u75AGo9Hi1OYOI+VDdnm3rYUPXjIWLVu44ZS3eejortNesvZzPYfSgaM9DbTj/7vOwCkZsN9W7XfVuTjgp1Ry8eOKVOoqV5B8FHZ1R1H66EtN1euHXlgjJnYwGaT81AEfTCc9cms9pJgk2ouNCui7U7Si/uF296LzaE1a5rXdL6juUowMSBHwAf7pUmGp+TW1GHbQUBKj6XgKM8UhUuoPb0lJnFPUv0b/L8uSz1i0Dn4XA+3lDfrUfyk4i1ZsctX1vBa7qCcSTby38iOOr0s9erztb41mp96eBmS4cu+sEBduHpNZQAM/hEzsB/xeeYPoZA6VpOTrhcH/0DI942se7bvXu0xCK1uevbXxwFV/R54ljD1izTF0Ulpo9FZNggSzpIPJowWgHVYVZzS/kSQevZ/FQpUtvbgFyKgmvZ9eXEc4I4CoPhd5FuGXWzD7VjJR0mQephMZdOgG47D2HvIULH0myhXLgOMTIA7tOWX/UxxzpKrmxj3x25IzFxxgRgdklG/vkNQvaxMpEoErZMIUTv1f5S3uYQk0gsOqjpqd21bXpsu4PBX6vzVMw6xRnoy/sCPyct9LJBGpSUTuFX5E/cA/B+dC0vWhTx7oFJM2OttJFsL2M2P9aYf/J9/8BnfsmyNjQvNa3vO3/uOeJUR+1/YvaIm86mJxQp3zqzImiyIhvRoQ213ECYNm2c68SemTzieYo837eSGILKw/6cuQRf3mVEs83RaDfw5LmlUrvuVA/8I6aFX2r/wBmmTQ+LGuJAM+P4N5qUgKq7vpl8eW6j1zHvjF0KX8uTr5N6Y/60sOr+AIiH9j9hmHgSwZOTx8p0eWPm6kjATRgXEePpL7w3iVVym4M1CjWpz2pKhSgI7AOfC7vTpSY3TRUh+hQ2KoTVLu2M+qfR/7o4PRJo+PPSl6roTBWVSBBuftZTF556GlIQ2UUn5IoOqhBQnmGiQtqrD/7qQi86A7MxxbrllqRfQbSs7jd+MkBtFiV6Fl2xwNkbL+J7XCE9k5WvcE3EnVQS71f4XjBnwb9aXfykFbuX1cVXLExYjqAV3xju2nu7F1Mn6+l0Px36llX5gdUCqbrlqNXvGLSOML8/8NufccP/HP2ALEK/TIwuTARy8D4uRwNz05SYbz17tQ64FDjMVxm94Egzas03aPyBEsOelt8hUAkn2dGJAcEg/s0l2FeitWdNN92GbzSOkFuKh0I2WZjmUUefZPa8oX8Wq878UicN9DlHZA8g0B5kG5slB1edHcDmWeM7ARn/hPQED6ztwSTuSBk42NtIg73bAgdG/hBSny+Zi4QgWUvn61qaN1tvR83sG0fM61dgQDdB9uGmtvnhf3Z/x5fbRTH9a+AZvaC6L1ZuxETsV2xpKvQNhXsZjMxqw9eRdADkPxqFTp3YC2Qv8mh72QamkNQpK+nDn6Cjj0zQH/0bIS6WBYupv5YPPSPljwJwR0XHTwHKM/6NRx8VvaHimyDoOKiqgUZU9bAy9V6zt1Ql8MDKXjIVfvsJvhDgaiBV9MnhxSZB4ImqmJm4kfF9svfE8AN6elOqm9VU+rG3MhUU961tfsus9ZkCT3kc5kg2uJPB85JajKL7Axrca+y+CWcZl+t4p9mOrMw3So6tWz2/hG8O5eItsVCvOkn+CBKUdlShF2fwFdS50ZusKRkRMaYwpiWvvzJF6Z5LXEf9tyylVI2nPymfYj8ICnd1BdZA8OQA6i0VdI/z5/QvBh3s+/F8MrKo77Trm2yVBzlgwir9hCFU4CeYwrFf+xzMN6R/9Yqf8YD+VDHmRn3lpjE7UHJDx5DDGQmHiylEq8wnjH4byxTdSQZpCZgB6tJktl3KOOr1K5etsQuHNZFs2pTg9XidfYThusABJpfdNf+cEofrRSMKhOKAy07uuj8qccefIkLFaYhgGGpetxxeb2wYUYpeSD1jVPeik//sYWFZEOtrgzyCKy3ZY8XHLWSqVxA7NK6jYAqHZv883JyPTs6OjUvSWLuUrn4JTHUzY114naYcgF+3jZU6GXOCTpADmcnD/PN5rbm4vEQEj3BbzxxmuRHaGLacdytCQrxP7RZ+30o10CmydvogjXkAKieJZwnvywjmGR9nUG7dWo2/G94CT3O7dt3oTjDXI4923DqNiNDRYBdN0hkqITV/l0ty304Ov2Vg02CmJTnIucOzwDX9NDowosCuHc5JonbXoRcywq4KDWAZR/l52TmoFOBTEkJoQndS9ZHEg1O9ibYSHslhz/DhkPFsqwxG1VivrlANoShUZb5fbnDjKHkxaW+3BiY8t4iSseP2+aRMiRFEEOeK7hQwy0pPn9MTIm0QXgIi33pm0JNf1eMDLCTdVxvkYg7EROktxh854p+o8P11QQPoch/xiABcj1pmicfcJA5QVMDJpngtwbW6POhbYbiZAriANgDpvsRWlb1ADhqSInd06rQqxFzhelk7eKcwIdKpzfscLihBEGwQOiAve2+OY55U7aOSyw7VwTIcP1AAAAAA",
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: "Tablet",
      description: "Smart tablet",
      price: 300,
      category: "Electronics",
      image: "https://th.bing.com/th/id/OIP.6eTm9m0H5BtUCymOMhwqbQHaFy?w=255&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      isAvailable: false,
      discount: 5
    },
    {
      id: 6,
      name: "Keyboard",
      description: "Mechanical keyboard",
      price: 45,
      category: "Accessories",
      image: "https://th.bing.com/th/id/OIP.CFGAmcoC76GayhXGJSZw3QHaEJ",
      isAvailable: false,
      discount: 0
    },
    {
      id: 7,
      name: "Gaming Mouse",
      description: "Gaming mouse",
      price: 45,
      category: "Accessories",
      image: "data:image/webp;base64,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",
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: "Monitor",
      description: "High-resolution monitor",
      price: 220,
      category: "Electronics",
      image: "https://th.bing.com/th/id/OIP.siGv78Ce6asx3bOnOWvYbQHaFi?w=248&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      isAvailable: false,
      discount: 0
    }
  ];*/
 
  constructor(private route: ActivatedRoute) {
     this.id = Number(this.route.snapshot.params['id']);

    this.product = this.productService.getProductById(this.id);

  }
  }

 /* ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    for (let p of this.products) {

      if (p.id === this.id) {
        this.isFound = true;
      }

    }

  }

}*/