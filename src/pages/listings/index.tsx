import { Component } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AtIcon, AtButton, AtFloatLayout, AtCheckbox, AtRange } from 'taro-ui'
import { mockListings } from '../../data/mockData'
import { Listing, HouseType, UnitType, Region } from '../../types/listing'
import { isFavorite, addToFavorites, removeFromFavorites } from '../../utils/storage'
import './index.scss'

interface State {
  listings: Listing[]
  filteredListings: Listing[]
  viewMode: 'card' | 'map'
  showFilter: boolean
  filterHouseTypes: string[]
  filterUnitTypes: string[]
  filterRegions: string[]
  priceRange: [number, number]
}

export default class ListingsPage extends Component<{}, State> {
  state: State = {
    listings: mockListings,
    filteredListings: mockListings,
    viewMode: 'card',
    showFilter: false,
    filterHouseTypes: [],
    filterUnitTypes: [],
    filterRegions: [],
    priceRange: [0, 10000]
  }

  componentDidMount() {
    this.setState({ filteredListings: mockListings })
  }

  handleViewToggle = () => {
    this.setState({
      viewMode: this.state.viewMode === 'card' ? 'map' : 'card'
    })
  }

  handleFilterClick = () => {
    this.setState({ showFilter: true })
  }

  handleFilterClose = () => {
    this.setState({ showFilter: false })
  }

  handleHouseTypeChange = (value: string[]) => {
    this.setState({ filterHouseTypes: value })
  }

  handleUnitTypeChange = (value: string[]) => {
    this.setState({ filterUnitTypes: value })
  }

  handleRegionChange = (value: string[]) => {
    this.setState({ filterRegions: value })
  }

  handlePriceRangeChange = (value: [number, number]) => {
    this.setState({ priceRange: value })
  }

  applyFilters = () => {
    const { listings, filterHouseTypes, filterUnitTypes, filterRegions, priceRange } = this.state
    
    let filtered = listings.filter(listing => {
      const houseTypeMatch = filterHouseTypes.length === 0 || filterHouseTypes.includes(listing.houseType)
      const unitTypeMatch = filterUnitTypes.length === 0 || filterUnitTypes.includes(listing.unitType)
      const regionMatch = filterRegions.length === 0 || filterRegions.includes(listing.region)
      const priceMatch = listing.monthlyRent >= priceRange[0] && listing.monthlyRent <= priceRange[1]
      
      return houseTypeMatch && unitTypeMatch && regionMatch && priceMatch
    })

    this.setState({ 
      filteredListings: filtered,
      showFilter: false 
    })
  }

  resetFilters = () => {
    this.setState({
      filterHouseTypes: [],
      filterUnitTypes: [],
      filterRegions: [],
      priceRange: [0, 10000],
      filteredListings: this.state.listings,
      showFilter: false
    })
  }

  handleListingClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/listing-detail/index?id=${id}`
    })
  }

  handleFavoriteClick = (e: any, id: string) => {
    e.stopPropagation()
    
    if (isFavorite(id)) {
      removeFromFavorites(id)
      Taro.showToast({ title: '已取消收藏', icon: 'none' })
    } else {
      addToFavorites(id)
      Taro.showToast({ title: '已添加到收藏', icon: 'success' })
    }
    
    this.forceUpdate()
  }

  renderCardView = () => {
    const { filteredListings } = this.state

    if (filteredListings.length === 0) {
      return (
        <View className='empty-state'>
          <Text>没有找到符合条件的房源</Text>
        </View>
      )
    }

    return (
      <ScrollView scrollY className='listings-scroll'>
        <View className='listings-grid'>
          {filteredListings.map(listing => (
            <View 
              key={listing.id} 
              className='listing-card'
              onClick={() => this.handleListingClick(listing.id)}
            >
              <View className='card-image-container'>
                <Image 
                  src={listing.photos[0]} 
                  className='card-image'
                  mode='aspectFill'
                />
                <View 
                  className='favorite-btn'
                  onClick={(e) => this.handleFavoriteClick(e, listing.id)}
                >
                  <AtIcon 
                    value={isFavorite(listing.id) ? 'heart-2' : 'heart'} 
                    size='24' 
                    color={isFavorite(listing.id) ? '#ff4d4f' : '#fff'}
                  />
                </View>
                <View className='card-badge'>{listing.houseType}</View>
              </View>
              <View className='card-content'>
                <View className='card-title'>{listing.title}</View>
                <View className='card-info'>
                  <AtIcon value='map-pin' size='14' color='#999' />
                  <Text className='card-info-text'>{listing.region} · {listing.nearestMRT}</Text>
                </View>
                <View className='card-footer'>
                  <View className='card-price'>
                    <Text className='price-amount'>${listing.monthlyRent}</Text>
                    <Text className='price-unit'>/月</Text>
                  </View>
                  <View className='card-type'>{listing.unitType}</View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    )
  }

  renderMapView = () => {
    return (
      <View className='map-view'>
        <Text className='map-placeholder'>地图功能开发中...</Text>
        <Text className='map-note'>将显示基于位置的房源分布</Text>
      </View>
    )
  }

  renderFilterPanel = () => {
    const { filterHouseTypes, filterUnitTypes, filterRegions, priceRange } = this.state

    const houseTypeOptions = Object.values(HouseType).map(type => ({
      value: type,
      label: type
    }))

    const unitTypeOptions = Object.values(UnitType).map(type => ({
      value: type,
      label: type
    }))

    const regionOptions = Object.values(Region).map(region => ({
      value: region,
      label: region
    }))

    return (
      <AtFloatLayout 
        isOpened={this.state.showFilter} 
        title='筛选房源'
        onClose={this.handleFilterClose}
      >
        <View className='filter-panel'>
          <View className='filter-section'>
            <Text className='filter-label'>房屋类型</Text>
            <AtCheckbox
              options={houseTypeOptions}
              selectedList={filterHouseTypes}
              onChange={this.handleHouseTypeChange}
            />
          </View>

          <View className='filter-section'>
            <Text className='filter-label'>租赁类型</Text>
            <AtCheckbox
              options={unitTypeOptions}
              selectedList={filterUnitTypes}
              onChange={this.handleUnitTypeChange}
            />
          </View>

          <View className='filter-section'>
            <Text className='filter-label'>区域</Text>
            <AtCheckbox
              options={regionOptions}
              selectedList={filterRegions}
              onChange={this.handleRegionChange}
            />
          </View>

          <View className='filter-section'>
            <Text className='filter-label'>
              月租范围: ${priceRange[0]} - ${priceRange[1]}
            </Text>
            <AtRange
              value={priceRange}
              min={0}
              max={10000}
              onChange={this.handlePriceRangeChange}
            />
          </View>

          <View className='filter-actions'>
            <AtButton size='normal' onClick={this.resetFilters}>重置</AtButton>
            <AtButton type='primary' size='normal' onClick={this.applyFilters}>应用</AtButton>
          </View>
        </View>
      </AtFloatLayout>
    )
  }

  render() {
    const { viewMode, filteredListings } = this.state

    return (
      <View className='listings-page'>
        <View className='listings-header'>
          <View className='header-info'>
            <Text className='header-title'>找到 {filteredListings.length} 个房源</Text>
          </View>
          <View className='header-actions'>
            <View className='action-btn' onClick={this.handleFilterClick}>
              <AtIcon value='filter' size='20' />
            </View>
            <View className='action-btn' onClick={this.handleViewToggle}>
              <AtIcon value={viewMode === 'card' ? 'list' : 'credit-card'} size='20' />
            </View>
          </View>
        </View>

        {viewMode === 'card' ? this.renderCardView() : this.renderMapView()}
        {this.renderFilterPanel()}
      </View>
    )
  }
}

