import { Component } from 'react'
import { View, Text, Image, Swiper, SwiperItem, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AtIcon, AtButton } from 'taro-ui'
import { mockListings } from '../../data/mockData'
import { Listing } from '../../types/listing'
import { isFavorite, addToFavorites, removeFromFavorites } from '../../utils/storage'
import './index.scss'

interface State {
  listing: Listing | null
  isFavorited: boolean
}

export default class ListingDetailPage extends Component<{}, State> {
  state: State = {
    listing: null,
    isFavorited: false
  }

  componentDidShow() {
    const params = Taro.getCurrentInstance().router?.params
    const listingId = params?.id
    
    if (listingId) {
      const listing = mockListings.find(l => l.id === listingId)
      if (listing) {
        this.setState({
          listing,
          isFavorited: isFavorite(listingId)
        })
      } else {
        Taro.showToast({
          title: '找不到房源',
          icon: 'none'
        })
        setTimeout(() => {
          Taro.navigateBack()
        }, 1500)
      }
    }
  }

  handleFavoriteToggle = () => {
    const { listing, isFavorited } = this.state
    if (!listing) return

    if (isFavorited) {
      removeFromFavorites(listing.id)
      Taro.showToast({ title: '已取消收藏', icon: 'none' })
    } else {
      addToFavorites(listing.id)
      Taro.showToast({ title: '已添加到收藏', icon: 'success' })
    }

    this.setState({ isFavorited: !isFavorited })
  }

  handleContact = () => {
    const { listing } = this.state
    if (!listing) return

    Taro.showModal({
      title: '联系发帖人',
      content: `您想联系 ${listing.poster} 吗？`,
      confirmText: '确定',
      cancelText: '取消'
    })
  }

  handleShare = () => {
    Taro.showToast({
      title: '分享功能开发中',
      icon: 'none'
    })
  }

  render() {
    const { listing, isFavorited } = this.state

    if (!listing) {
      return (
        <View className='loading'>
          <Text>加载中...</Text>
        </View>
      )
    }

    return (
      <View className='detail-page'>
        <ScrollView scrollY className='detail-scroll'>
          {/* Image Gallery */}
          <Swiper
            className='image-gallery'
            indicatorColor='rgba(255, 255, 255, 0.5)'
            indicatorActiveColor='#fff'
            circular
            indicatorDots
            autoplay
          >
            {listing.photos.map((photo, index) => (
              <SwiperItem key={index}>
                <Image src={photo} className='gallery-image' mode='aspectFill' />
              </SwiperItem>
            ))}
          </Swiper>

          {/* Main Info */}
          <View className='detail-content'>
            <View className='detail-header'>
              <View className='header-left'>
                <Text className='detail-title'>{listing.title}</Text>
                <View className='detail-price'>
                  <Text className='price-amount'>${listing.monthlyRent}</Text>
                  <Text className='price-unit'>/月</Text>
                </View>
              </View>
            </View>

            {/* Property Tags */}
            <View className='property-tags'>
              <View className='tag'>{listing.houseType}</View>
              <View className='tag'>{listing.unitType}</View>
              <View className='tag'>{listing.region}</View>
            </View>

            {/* Location Info */}
            <View className='info-section'>
              <View className='section-title'>
                <AtIcon value='map-pin' size='20' color='#6190E8' />
                <Text className='section-title-text'>位置信息</Text>
              </View>
              <View className='info-row'>
                <Text className='info-label'>区域:</Text>
                <Text className='info-value'>{listing.region}</Text>
              </View>
              <View className='info-row'>
                <Text className='info-label'>最近地铁站:</Text>
                <Text className='info-value'>{listing.nearestMRT}</Text>
              </View>
              <View className='info-row'>
                <Text className='info-label'>邮政编码:</Text>
                <Text className='info-value'>{listing.postalCode}</Text>
              </View>
            </View>

            {/* Description */}
            <View className='info-section'>
              <View className='section-title'>
                <AtIcon value='file-generic' size='20' color='#6190E8' />
                <Text className='section-title-text'>房源描述</Text>
              </View>
              <Text className='description-text'>{listing.description}</Text>
            </View>

            {/* Poster Info */}
            <View className='info-section'>
              <View className='section-title'>
                <AtIcon value='user' size='20' color='#6190E8' />
                <Text className='section-title-text'>发帖人</Text>
              </View>
              <Text className='poster-name'>{listing.poster}</Text>
              <Text className='posted-date'>发布于 {listing.createdAt}</Text>
            </View>
          </View>
        </ScrollView>

        {/* Action Bar */}
        <View className='action-bar'>
          <View className='action-icon' onClick={this.handleFavoriteToggle}>
            <AtIcon 
              value={isFavorited ? 'heart-2' : 'heart'} 
              size='28' 
              color={isFavorited ? '#ff4d4f' : '#666'}
            />
            <Text className='action-text'>收藏</Text>
          </View>
          <View className='action-icon' onClick={this.handleShare}>
            <AtIcon value='share' size='28' color='#666' />
            <Text className='action-text'>分享</Text>
          </View>
          <View className='action-button'>
            <AtButton type='primary' onClick={this.handleContact}>
              联系发帖人
            </AtButton>
          </View>
        </View>
      </View>
    )
  }
}

